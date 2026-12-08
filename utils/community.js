// 社区功能：微信登录、发帖、点赞、图片上传/下载（全部走 WorkBuddy 云服务）
const { cloud } = require('./cloud')
const store = require('./store')
const translator = require('./translator')

function rand6() {
    return Math.random().toString(36).slice(2, 8)
}

// 压缩图片并读成 base64 文本（SDK 小程序端只支持字符串，不走二进制上传）
// 返回 { base64, mime }，base64 是不带 data: 前缀的纯内容
function imageToBase64(filePath) {
    return new Promise(function (resolve, reject) {
        const doRead = function (src) {
            wx.getFileSystemManager().readFile({
                filePath: src,
                encoding: 'base64',
                success: function (r) {
                    const ext = (src.split('.').pop() || '').toLowerCase()
                    const mime = ext === 'png' ? 'image/png' : 'image/jpeg'
                    resolve({ base64: r.data, mime: mime })
                },
                fail: reject
            })
        }
        // 先压缩，减少 base64 体积（数据库文本字段）
        if (wx.compressImage) {
            wx.compressImage({
                src: filePath,
                quality: 60,
                success: function (res) { doRead(res.tempFilePath || filePath) },
                fail: function () { doRead(filePath) }
            })
        } else {
            doRead(filePath)
        }
    })
}

// 确保云登录：已有会话直接返回，否则 wx.login 换 WorkBuddy 会话
function ensureLogin() {
    return new Promise(function (resolve, reject) {
        cloud.auth.getSession().then(function (res) {
            if (!res.error && res.data) {
                resolve(res.data)
                return
            }
            wx.login({
                success: function (loginRes) {
                    if (!loginRes.code) {
                        reject(new Error('登录失败，请重试'))
                        return
                    }
                    let appid = ''
                    try { appid = wx.getAccountInfoSync().miniProgram.appId } catch (e) {}
                    cloud.auth.signInWithWechat(loginRes.code, appid).then(function (r) {
                        if (r.error) reject(r.error)
                        else resolve(r.data)
                    }).catch(reject)
                },
                fail: function (err) { reject(err) }
            })
        }).catch(reject)
    })
}

// 当前会话（不主动登录）
function getSession() {
    return cloud.auth.getSession()
}

// 图片转成本地临时文件：优先用帖子自带的 base64（新数据），旧数据走 storage 下载
function imageToLocalFile(base64, mime, imagePath) {
    return new Promise(function (resolve, reject) {
        if (base64) {
            try {
                const fp = wx.env.USER_DATA_PATH + '/cm_' + Date.now() + '_' + rand6() + (mime === 'image/png' ? '.png' : '.jpg')
                wx.getFileSystemManager().writeFile({
                    filePath: fp,
                    data: base64,
                    encoding: 'base64',
                    success: function () { resolve(fp) },
                    fail: reject
                })
            } catch (e) { reject(e) }
            return
        }
        // 兼容旧数据（走 storage 二进制下载，小程序端支持有限）
        if (!imagePath) { reject(new Error('无图片')); return }
        cloud.storage.download(imagePath).then(function (r) {
            if (r.error) { reject(r.error); return }
            let buf = r.data
            if (buf && typeof buf.arrayBuffer === 'function') buf = buf.arrayBuffer()
            Promise.resolve(buf).then(function (b) {
                const fp = wx.env.USER_DATA_PATH + '/cm_' + Date.now() + '_' + rand6() + '.img'
                wx.getFileSystemManager().writeFileSync(fp, b, 'binary')
                resolve(fp)
            }).catch(reject)
        }).catch(reject)
    })
}

// 兼容旧接口名
function cacheImage(path) {
    return imageToLocalFile('', '', path)
}

// 拉取社区动态：帖子 + 点赞数 + 我是否已赞（一次 RPC）
async function feed() {
    const { data, error } = await cloud.database.rpc('community_feed')
    if (error) throw error
    return data || []
}

// 发布帖子（图片压缩成 base64 直接存库，绕开 SDK 小程序端二进制限制）
async function publish(content, imageLocalPath) {
    const session = await ensureLogin()
    let imageData = ''
    let mime = ''
    if (imageLocalPath) {
        const img = await imageToBase64(imageLocalPath)
        imageData = img.base64
        mime = img.mime
    }
    const profile = store.getProfile()
    const lesson = translator.lessonOfToday()
    const row = {
        content: (content || '').trim(),
        image_data: imageData,
        owner_name: profile.nickname || (session.user && session.user.name) || '粤语学友',
        avatar_url: profile.avatarUrl || (session.user && session.user.avatarUrl) || '',
        streak: store.calcStreak(),
        lesson_text: lesson ? lesson.cantonese || (typeof lesson === 'string' ? lesson : '') : ''
    }
    // mime 暂存在 image_path 字段，供显示时判断扩展名
    if (mime === 'image/png') row.image_path = 'inline:png'
    const { data, error } = await cloud.database
        .from('community_posts')
        .insert(row)
        .select()
    if (error) throw error
    return (data && data[0]) || null
}

// 点赞 / 取消点赞
async function toggleLike(postId, liked) {
    const session = await ensureLogin()
    const uid = session.user.id
    if (liked) {
        return await cloud.database
            .from('community_likes')
            .delete()
            .eq('post_id', postId)
            .eq('owner_id', uid)
    }
    // owner_id 不传，由数据库 DEFAULT auth.uid() 填充
    return await cloud.database.from('community_likes').insert({ post_id: postId })
}

// 删除自己的帖子（RLS 保证只能删自己的）
async function removePost(postId) {
    const r = await cloud.database
        .from('community_posts')
        .delete()
        .eq('id', postId)
        .select()
    if (r.error) throw r.error
    return (r.data || []).length
}

// 拉取某条帖子的评论列表
async function listComments(postId) {
    const { data, error } = await cloud.database.rpc('community_comments_of', { p_post: postId })
    if (error) throw error
    return data || []
}

// 发表评论（先确保登录，昵称头像用本地资料）
async function addComment(postId, text) {
    const session = await ensureLogin()
    const profile = store.getProfile()
    const row = {
        post_id: postId,
        content: (text || '').trim(),
        owner_name: profile.nickname || (session.user && session.user.name) || '粤语学友',
        avatar_url: profile.avatarUrl || (session.user && session.user.avatarUrl) || ''
    }
    const { data, error } = await cloud.database
        .from('community_comments')
        .insert(row)
        .select()
    if (error) throw error
    return (data && data[0]) || null
}

// 删除自己的评论（RLS 保证只能删自己的）
async function removeComment(commentId) {
    const r = await cloud.database
        .from('community_comments')
        .delete()
        .eq('id', commentId)
        .select()
    if (r.error) throw r.error
    return (r.data || []).length
}

module.exports = {
    ensureLogin,
    getSession,
    feed,
    publish,
    toggleLike,
    removePost,
    listComments,
    addComment,
    removeComment,
    imageToLocalFile,
    cacheImage
}
