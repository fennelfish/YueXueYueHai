const store = require('../../utils/store')
const data = require('../../utils/data')

Page({
    data: {
        profile: {},
        draftNickname: '',
        draftAvatar: '',
        stats: {},
        streak: 0,
        vocabCount: 0,
        earnedCount: 0
    },

    onShow() {
        this.refresh()
    },

    refresh() {
        const res = store.evaluateBadges(data.badges)
        this.setData({
            profile: store.getProfile(),
            stats: store.getStats(),
            streak: store.calcStreak(),
            vocabCount: store.getVocab().length,
            earnedCount: res.earned.length
        })
    },

    onChooseAvatar(e) {
        const url = e.detail.avatarUrl
        this.setData({ draftAvatar: url })
    },

    onNicknameInput(e) {
        this.setData({ draftNickname: e.detail.value })
    },

    onNicknameChange(e) {
        this.setData({ draftNickname: e.detail.value })
    },

    doLogin() {
        const nickname = (this.data.draftNickname || '').trim()
        if (!nickname) {
            wx.showToast({ title: '请填写微信昵称', icon: 'none' })
            return
        }
        const profile = {
            loggedIn: true,
            nickname: nickname,
            avatarUrl: this.data.draftAvatar || ''
        }
        store.saveProfile(profile)
        this.setData({ profile: profile })
        wx.showToast({ title: '登录成功', icon: 'success' })
    },

    doLogout() {
        const self = this
        wx.showModal({
            title: '退出登录',
            content: '确定要退出吗？学习数据会保留在本机。',
            success(res) {
                if (res.confirm) {
                    const profile = { loggedIn: false, nickname: '', avatarUrl: '' }
                    store.saveProfile(profile)
                    self.setData({ profile: profile, draftNickname: '', draftAvatar: '' })
                    wx.showToast({ title: '已退出', icon: 'success' })
                }
            }
        })
    },

    goCommunity() {
        wx.navigateTo({ url: '/pages/community/community' })
    },

    goPlan() {
        wx.navigateTo({ url: '/pages/plan/plan' })
    },

    goBadges() {
        wx.navigateTo({ url: '/pages/badges/badges' })
    },

    goPoster() {
        wx.navigateTo({ url: '/pages/poster/poster' })
    },

    goVocab() {
        wx.switchTab({ url: '/pages/vocab/vocab' })
    },

    onShareAppMessage() {
        return {
            title: '每日跟读 · 粤语跟读打卡，一起来学粤语',
            path: '/pages/index/index'
        }
    }
})
