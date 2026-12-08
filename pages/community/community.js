const community = require('../../utils/community')
const store = require('../../utils/store')

Page({
    data: {
        posts: [],
        loading: true,
        myUid: '',
        loggedIn: false,
        showCompose: false,
        composeImage: '',
        composeText: '',
        showComments: false,
        commentPostId: 0,
        commentPostName: '',
        comments: [],
        commentText: '',
        commentLoading: false
    },

    onLoad(options) {
        // 从海报页跳转过来：自动带上刚生成的海报图打开发布框
        if (options && options.fromPoster === '1') {
            const app = getApp()
            const image = (app.globalData && app.globalData.pendingPostImage) || ''
            if (image) {
                this.setData({
                    showCompose: true,
                    composeImage: image,
                    composeText: '打卡第 ' + store.calcStreak() + ' 天，粤语爱上口！'
                })
                app.globalData.pendingPostImage = ''
            }
        }
    },

    onShow() {
        this.loadFeed()
    },

    async loadFeed() {
        this.setData({ loading: true })
        try {
            // 先尝试拿会话，拿到用户 id 用于判断"我的帖子"
            let myUid = ''
            try {
                const res = await community.getSession()
                if (res && !res.error && res.data) {
                    myUid = res.data.user.id
                    this.setData({ loggedIn: true })
                }
            } catch (e) {}
            const rows = await community.feed()
            const self = this
            const posts = rows.map(function (r) {
                return {
                    id: r.id,
                    ownerName: r.owner_name || '粤语学友',
                    avatarUrl: r.avatar_url || '',
                    content: r.content || '',
                    imagePath: r.image_path || '',
                    imageData: r.image_data || '',
                    localImage: '',
                    imageFailed: false,
                    streak: r.streak || 0,
                    lessonText: r.lesson_text || '',
                    createdText: self.timeAgo(r.created_at),
                    likeCount: Number(r.like_count) || 0,
                    liked: !!r.liked,
                    commentCount: Number(r.comment_count) || 0,
                    mine: !!myUid && r.owner_id === myUid
                }
            })
            this.setData({ posts: posts, myUid: myUid, loading: false })
            // 异步加载图片到本地显示
            this.cacheImages(posts)
        } catch (err) {
            this.setData({ loading: false })
            wx.showToast({ title: '社区加载失败，请检查网络', icon: 'none', duration: 2500 })
        }
    },

    cacheImages(posts) {
        const self = this
        posts.forEach(function (p) {
            // base64 图片直接内联显示，无需下载
            if (p.imageData) {
                const mime = (p.imagePath === 'inline:png') ? 'image/png' : 'image/jpeg'
                const idx = self.data.posts.findIndex(function (x) { return x.id === p.id })
                if (idx >= 0) self.setData({ ['posts[' + idx + '].localImage']: 'data:' + mime + ';base64,' + p.imageData })
                return
            }
            if (!p.imagePath) return
            community.imageToLocalFile('', '', p.imagePath).then(function (localPath) {
                const idx = self.data.posts.findIndex(function (x) { return x.id === p.id })
                if (idx >= 0) self.setData({ ['posts[' + idx + '].localImage']: localPath })
            }).catch(function () {
                const idx = self.data.posts.findIndex(function (x) { return x.id === p.id })
                if (idx >= 0) self.setData({ ['posts[' + idx + '].imageFailed']: true })
            })
        })
    },

    timeAgo(ts) {
        if (!ts) return ''
        const diff = Date.now() - new Date(ts).getTime()
        const min = Math.floor(diff / 60000)
        if (min < 1) return '刚刚'
        if (min < 60) return min + ' 分钟前'
        const hour = Math.floor(min / 60)
        if (hour < 24) return hour + ' 小时前'
        const day = Math.floor(hour / 24)
        if (day < 30) return day + ' 天前'
        const d = new Date(ts)
        return (d.getMonth() + 1) + '月' + d.getDate() + '日'
    },

    onPullDownRefresh() {
        const self = this
        this.loadFeed().then(function () {
            wx.stopPullDownRefresh()
        })
    },

    // 发布入口：直接打开发布框，写文字即可发布；图片可选（登录在提交时自动完成）
    goPublish() {
        this.openCompose('')
    },

    openCompose(imagePath, text) {
        this.setData({
            showCompose: true,
            composeImage: imagePath || '',
            composeText: text !== undefined ? text : ''
        })
    },

    // 发布框内添加图片（选填）
    pickImage() {
        wx.chooseMedia({
            count: 1,
            mediaType: ['image'],
            sourceType: ['album', 'camera'],
            success: (res) => {
                const file = res.tempFiles && res.tempFiles[0]
                if (file) this.setData({ composeImage: file.tempFilePath })
            }
        })
    },

    // 移除已选图片
    removeImage() {
        this.setData({ composeImage: '' })
    },

    closeCompose() {
        this.setData({ showCompose: false })
    },

    noop() {},

    onComposeInput(e) {
        this.setData({ composeText: e.detail.value })
    },

    async submitPost() {
        const image = this.data.composeImage
        const text = (this.data.composeText || '').trim()
        if (!image && !text) {
            wx.showToast({ title: '写点文字就能发布', icon: 'none' })
            return
        }
        wx.showLoading({ title: '发布中', mask: true })
        try {
            await community.publish(text, image)
            wx.hideLoading()
            this.setData({ showCompose: false })
            wx.showToast({ title: '发布成功', icon: 'success' })
            this.loadFeed()
        } catch (err) {
            wx.hideLoading()
            const msg = (err && (err.message || err.msg)) || '发布失败，请重试'
            wx.showToast({ title: msg.slice(0, 14), icon: 'none', duration: 2500 })
        }
    },

    async onLike(e) {
        const id = e.currentTarget.dataset.id
        const idx = this.data.posts.findIndex(function (x) { return x.id === id })
        if (idx < 0) return
        const post = this.data.posts[idx]
        const liked = post.liked
        // 乐观更新
        this.setData({
            ['posts[' + idx + '].liked']: !liked,
            ['posts[' + idx + '].likeCount']: Math.max(0, post.likeCount + (liked ? -1 : 1))
        })
        try {
            const r = await community.toggleLike(id, liked)
            if (r && r.error) throw r.error
        } catch (err) {
            // 回滚
            this.setData({
                ['posts[' + idx + '].liked']: liked,
                ['posts[' + idx + '].likeCount']: post.likeCount
            })
            wx.showToast({ title: '需要登录才能点赞', icon: 'none' })
        }
    },

    // ---------- 评论 ----------
    async openComments(e) {
        const id = e.currentTarget.dataset.id
        const idx = this.data.posts.findIndex(function (x) { return x.id === id })
        const name = idx >= 0 ? this.data.posts[idx].ownerName : '这条动态'
        this.setData({
            showComments: true,
            commentPostId: id,
            commentPostName: name,
            comments: [],
            commentText: '',
            commentLoading: true
        })
        try {
            const rows = await community.listComments(id)
            const myUid = this.data.myUid
            const self = this
            const comments = rows.map(function (r) {
                return {
                    id: r.id,
                    ownerId: r.owner_id,
                    ownerName: r.owner_name || '粤语学友',
                    avatarUrl: r.avatar_url || '',
                    content: r.content || '',
                    createdText: self.timeAgo(r.created_at),
                    mine: !!myUid && r.owner_id === myUid
                }
            })
            this.setData({ comments: comments, commentLoading: false })
        } catch (err) {
            this.setData({ commentLoading: false })
            wx.showToast({ title: '评论加载失败', icon: 'none' })
        }
    },

    closeComments() {
        this.setData({ showComments: false })
    },

    noop2() {},

    onCommentInput(e) {
        this.setData({ commentText: e.detail.value })
    },

    async submitComment() {
        const text = (this.data.commentText || '').trim()
        if (!text) {
            wx.showToast({ title: '写点评论再发送', icon: 'none' })
            return
        }
        wx.showLoading({ title: '发送中', mask: true })
        try {
            await community.addComment(this.data.commentPostId, text)
            wx.hideLoading()
            this.setData({ commentText: '' })
            // 重新拉取评论
            const rows = await community.listComments(this.data.commentPostId)
            const myUid = this.data.myUid
            const self = this
            const comments = rows.map(function (r) {
                return {
                    id: r.id,
                    ownerId: r.owner_id,
                    ownerName: r.owner_name || '粤语学友',
                    avatarUrl: r.avatar_url || '',
                    content: r.content || '',
                    createdText: self.timeAgo(r.created_at),
                    mine: !!myUid && r.owner_id === myUid
                }
            })
            this.setData({ comments: comments })
            // 更新列表里的评论数
            const idx = this.data.posts.findIndex(function (x) { return x.id === self.data.commentPostId })
            if (idx >= 0) {
                this.setData({ ['posts[' + idx + '].commentCount']: comments.length })
            }
        } catch (err) {
            wx.hideLoading()
            const msg = (err && (err.message || err.msg)) || '发送失败，请重试'
            wx.showToast({ title: msg.slice(0, 14), icon: 'none' })
        }
    },

    onDeleteComment(e) {
        const id = e.currentTarget.dataset.id
        const self = this
        wx.showModal({
            title: '删除评论',
            content: '确定删除这条评论吗？',
            confirmColor: '#D1402A',
            success: async function (res) {
                if (!res.confirm) return
                try {
                    await community.removeComment(id)
                    const rows = await community.listComments(self.data.commentPostId)
                    const myUid = self.data.myUid
                    const comments = rows.map(function (r) {
                        return {
                            id: r.id,
                            ownerId: r.owner_id,
                            ownerName: r.owner_name || '粤语学友',
                            avatarUrl: r.avatar_url || '',
                            content: r.content || '',
                            createdText: self.timeAgo(r.created_at),
                            mine: !!myUid && r.owner_id === myUid
                        }
                    })
                    self.setData({ comments: comments })
                    const idx = self.data.posts.findIndex(function (x) { return x.id === self.data.commentPostId })
                    if (idx >= 0) self.setData({ ['posts[' + idx + '].commentCount']: comments.length })
                } catch (err) {
                    wx.showToast({ title: '删除失败', icon: 'none' })
                }
            }
        })
    },

    onDelete(e) {
        const id = e.currentTarget.dataset.id
        const self = this
        wx.showModal({
            title: '删除动态',
            content: '确定删除这条动态吗？',
            confirmColor: '#D1402A',
            success: async function (res) {
                if (!res.confirm) return
                try {
                    await community.removePost(id)
                    wx.showToast({ title: '已删除', icon: 'success' })
                    self.loadFeed()
                } catch (err) {
                    wx.showToast({ title: '删除失败', icon: 'none' })
                }
            }
        })
    },

    previewImage(e) {
        const url = e.currentTarget.dataset.url
        if (!url) return
        wx.previewImage({ urls: [url], current: url })
    },

    onShareAppMessage() {
        return {
            title: '来打卡社区看看大家的粤语学习日常',
            path: '/pages/community/community'
        }
    }
})
