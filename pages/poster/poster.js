const store = require('../../utils/store')
const data = require('../../utils/data')

Page({
    data: {
        posterPath: ''
    },

    canvas: null,
    canvasNode: null,

    onLoad() {
        store.bump('totalShares')
        store.evaluateBadges(data.badges)
    },

    onReady() {
        this.drawPoster()
    },

    drawPoster() {
        const self = this
        wx.createSelectorQuery()
            .in(this)
            .select('#posterCanvas')
            .fields({ node: true, size: true })
            .exec(function (res) {
                if (!res || !res[0] || !res[0].node) {
                    // 预览环境不支持 2d canvas 时，给出降级提示
                    wx.showToast({ title: '当前环境不支持海报绘制，请在真机使用', icon: 'none', duration: 2500 })
                    return
                }
                const canvas = res[0].node
                const ctx = canvas.getContext('2d')
                let dpr = 2
                try {
                    dpr = (wx.getWindowInfo && wx.getWindowInfo().pixelRatio) || (wx.getSystemInfoSync().pixelRatio) || 2
                } catch (e) {
                    dpr = 2
                }

                // 设计稿 600 x 900
                const W = 600
                const H = 900
                canvas.width = W * dpr
                canvas.height = H * dpr
                ctx.scale(dpr, dpr)

                // 背景
                const grad = ctx.createLinearGradient(0, 0, 0, H)
                grad.addColorStop(0, '#E8573F')
                grad.addColorStop(1, '#C1331F')
                ctx.fillStyle = grad
                ctx.fillRect(0, 0, W, H)

                // 装饰圆
                ctx.fillStyle = 'rgba(255,255,255,0.08)'
                ctx.beginPath()
                ctx.arc(W - 60, 120, 160, 0, Math.PI * 2)
                ctx.fill()
                ctx.beginPath()
                ctx.arc(40, H - 100, 120, 0, Math.PI * 2)
                ctx.fill()

                // 标题
                ctx.fillStyle = '#FFFFFF'
                ctx.font = 'bold 44px sans-serif'
                ctx.textAlign = 'center'
                ctx.fillText('每日跟读 · 粤语打卡', W / 2, 100)

                // 连续天数大字
                const streak = store.calcStreak()
                const total = store.totalCheckins()
                ctx.fillStyle = '#FFE9A8'
                ctx.font = 'bold 150px sans-serif'
                ctx.fillText(String(streak), W / 2, 300)
                ctx.fillStyle = '#FFFFFF'
                ctx.font = '30px sans-serif'
                ctx.fillText('天 · 连续打卡', W / 2, 350)

                // 白色内容卡
                ctx.fillStyle = '#FFFFFF'
                roundRect(ctx, 50, 400, 500, 360, 24)
                ctx.fill()

                // 今日句子
                const lesson = self.getLesson()
                ctx.fillStyle = '#D1402A'
                ctx.font = '24px sans-serif'
                ctx.textAlign = 'left'
                ctx.fillText('今日跟读', 84, 450)

                ctx.fillStyle = '#2B2724'
                ctx.font = 'bold 34px sans-serif'
                wrapText(ctx, lesson.cantonese, 84, 500, 432, 46)

                ctx.fillStyle = '#D1402A'
                ctx.font = '22px monospace'
                wrapText(ctx, lesson.jyutping, 84, 590, 432, 32)

                ctx.fillStyle = '#8A8078'
                ctx.font = '22px sans-serif'
                ctx.fillText('累计打卡 ' + total + ' 天 · 已收藏 ' + store.getVocab().length + ' 个生词', 84, 700)

                // 底部标语
                ctx.fillStyle = '#FFE9A8'
                ctx.font = '26px sans-serif'
                ctx.textAlign = 'center'
                ctx.fillText('粤语爱上口，坚持每一天', W / 2, 830)

                // 导出图片
                wx.canvasToTempFilePath({
                    canvas: canvas,
                    success(res) {
                        self.setData({ posterPath: res.tempFilePath })
                    },
                    fail() {
                        wx.showToast({ title: '海报生成失败', icon: 'none' })
                    }
                }, self)
            })
    },

    getLesson() {
        const idx = getApp().globalData.currentLessonIndex || 0
        return data.lessons[idx] || data.lessons[0]
    },

    savePoster() {
        const path = this.data.posterPath
        if (!path) {
            wx.showToast({ title: '海报尚未生成', icon: 'none' })
            return
        }
        const self = this
        wx.saveImageToPhotosAlbum({
            filePath: path,
            success() {
                wx.showToast({ title: '已保存到相册', icon: 'success' })
            },
            fail(err) {
                if (err.errMsg && err.errMsg.indexOf('auth deny') !== -1) {
                    wx.showModal({
                        title: '需要授权',
                        content: '请允许保存到相册后重试',
                        success(res) {
                            if (res.confirm) wx.openSetting()
                        }
                    })
                } else {
                    wx.showToast({ title: '保存失败，请在真机使用', icon: 'none' })
                }
            }
        })
    },

    // 把当前海报直接发布到社区
    goCommunity() {
        const path = this.data.posterPath
        if (!path) {
            wx.showToast({ title: '海报尚未生成', icon: 'none' })
            return
        }
        // 通过全局把海报临时路径带给社区发布页
        getApp().globalData.pendingPostImage = path
        wx.navigateTo({ url: '/pages/community/community?fromPoster=1' })
    },

    onShareAppMessage() {
        return {
            title: '我已连续打卡 ' + store.calcStreak() + ' 天，一起来学粤语！',
            path: '/pages/index/index',
            imageUrl: this.data.posterPath || ''
        }
    }
})

function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath()
    ctx.moveTo(x + r, y)
    ctx.lineTo(x + w - r, y)
    ctx.quadraticCurveTo(x + w, y, x + w, y + r)
    ctx.lineTo(x + w, y + h - r)
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
    ctx.lineTo(x + r, y + h)
    ctx.quadraticCurveTo(x, y + h, x, y + h - r)
    ctx.lineTo(x, y + r)
    ctx.quadraticCurveTo(x, y, x + r, y)
    ctx.closePath()
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const chars = (text || '').split('')
    let line = ''
    let yy = y
    for (let i = 0; i < chars.length; i++) {
        const test = line + chars[i]
        const width = ctx.measureText(test).width
        if (width > maxWidth && line) {
            ctx.fillText(line, x, yy)
            line = chars[i]
            yy += lineHeight
        } else {
            line = test
        }
    }
    if (line) ctx.fillText(line, x, yy)
}
