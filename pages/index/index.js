const store = require('../../utils/store')
const translator = require('../../utils/translator')
const data = require('../../utils/data')

const RECORD_TIP_IDLE = '读完后点击“开始录音”，录下你的粤语发音'
const RECORD_TIP_REC = '正在录音，读完句子后点击停止'
const RECORD_TIP_DONE = '录音完成，可点“试听”回听自己的发音'

Page({
    data: {
        greeting: '',
        todayText: '',
        streak: 0,
        totalCheckins: 0,
        weekDays: [],
        lesson: {},
        lessonNo: 1,
        showJyutping: true,
        recording: false,
        recordTime: '00:00',
        hasRecording: false,
        recordTip: RECORD_TIP_IDLE,
        waveBars: [],
        checkedInToday: false,
        planSummary: '' // 学习规划摘要（来自规划页）
    },

    recorder: null,
    timer: null,
    seconds: 0,
    ownAudio: null,

    onLoad() {
        this.initHeader()
        this.initLesson()
    },

    onShow() {
        this.refreshStatus()
        const plan = wx.getStorageSync('yy_plan_summary')
        this.setData({ planSummary: plan ? (plan.daysText + ' ' + plan.slotsText) : '' })
    },

    onUnload() {
        this.stopTimer()
        if (this.recorder) {
            try { this.recorder.stop() } catch (e) {}
        }
    },

    initHeader() {
        const h = new Date().getHours()
        let greeting = '你好，早上好'
        if (h >= 11 && h < 14) greeting = '你好，中午好'
        else if (h >= 14 && h < 18) greeting = '你好，下午好'
        else if (h >= 18) greeting = '你好，晚上好'

        const now = new Date()
        const week = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
        const todayText = now.getFullYear() + '年' + (now.getMonth() + 1) + '月' + now.getDate() + '日 · ' + week[now.getDay()]
        this.setData({ greeting, todayText })
    },

    initLesson() {
        const lesson = translator.lessonOfToday()
        const all = data.lessons
        let index = 0
        for (let i = 0; i < all.length; i++) {
            if (all[i].id === lesson.id) { index = i; break }
        }
        getApp().globalData.currentLessonIndex = index
        this.setData({
            lesson: lesson,
            lessonNo: index + 1
        })
    },

    refreshStatus() {
        const streak = store.calcStreak()
        const total = store.totalCheckins()
        const days = store.recentDays(7)
        const today = store.getTodayCheckin()
        this.setData({
            streak: streak,
            totalCheckins: total,
            weekDays: days,
            checkedInToday: !!today,
            hasRecording: getApp().globalData.lastRecordingPath ? true : false
        })
    },

    toggleJyutping() {
        this.setData({ showJyutping: !this.data.showJyutping })
    },

    addWord(e) {
        const word = e.currentTarget.dataset.word
        const res = store.addVocab({
            text: word.text,
            jyutping: word.jyutping,
            mean: word.mean,
            source: '每日跟读'
        })
        if (res.added) {
            wx.showToast({ title: '已加入生词本', icon: 'success' })
        } else {
            wx.showToast({ title: '已在生词本中', icon: 'none' })
        }
    },

    toggleRecord() {
        if (this.data.recording) this.stopRecord()
        else this.startRecord()
    },

    startRecord() {
        const self = this
        this.seconds = 0
        this.setData({
            recording: true,
            recordTime: '00:00',
            recordTip: RECORD_TIP_REC,
            waveBars: this.makeWave()
        })

        try {
            if (!this.recorder) this.recorder = wx.getRecorderManager()
            this.recorder.onStop(function (res) {
                self.stopTimer()
                const path = res && res.tempFilePath ? res.tempFilePath : ''
                if (path) {
                    getApp().globalData.lastRecordingPath = path
                    self.setData({ hasRecording: true, recordTip: RECORD_TIP_DONE, recording: false })
                    wx.showToast({ title: '录音已保存', icon: 'success' })
                } else {
                    self.setData({ recording: false, recordTip: RECORD_TIP_IDLE })
                }
            })
            this.recorder.onError(function () {
                self.stopTimer()
                self.setData({ recording: false, recordTip: '录音不可用，请在真机或开发者工具中使用' })
                wx.showToast({ title: '录音不可用', icon: 'none' })
            })
            this.recorder.start({
                duration: 60000,
                format: 'mp3',
                sampleRate: 16000,
                numberOfChannels: 1
            })
        } catch (e) {
            this.setData({ recording: false, recordTip: '当前环境不支持录音，请在真机使用' })
        }

        this.startTimer()
    },

    stopRecord() {
        if (this.recorder) {
            try { this.recorder.stop() } catch (e) {}
        }
        this.stopTimer()
        this.setData({ recording: false })
    },

    startTimer() {
        const self = this
        this.timer = setInterval(function () {
            self.seconds++
            const m = self.seconds >= 60 ? Math.floor(self.seconds / 60) : 0
            const s = self.seconds % 60
            self.setData({
                recordTime: (m < 10 ? '0' + m : m) + ':' + (s < 10 ? '0' + s : s),
                waveBars: self.makeWave()
            })
        }, 1000)
    },

    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer)
            this.timer = null
        }
    },

    makeWave() {
        const arr = []
        for (let i = 0; i < 28; i++) {
            arr.push(12 + Math.floor(Math.random() * 56))
        }
        return arr
    },

    playOwn() {
        const path = getApp().globalData.lastRecordingPath
        if (!path) {
            wx.showToast({ title: '请先录音', icon: 'none' })
            return
        }
        if (this.ownAudio) {
            try { this.ownAudio.destroy() } catch (e) {}
        }
        this.ownAudio = wx.createInnerAudioContext()
        this.ownAudio.src = path
        this.ownAudio.play()
        wx.showToast({ title: '正在播放你的录音', icon: 'none' })
    },

    doCheckin() {
        if (this.data.checkedInToday) return
        const hasRec = getApp().globalData.lastRecordingPath ? true : false
        const res = store.saveCheckin(this.data.lesson.id, hasRec)
        const badgeRes = store.evaluateBadges(data.badges)

        this.setData({ checkedInToday: true })
        this.refreshStatus()

        let title = '打卡成功！连续 ' + store.calcStreak() + ' 天'
        if (badgeRes.newly.length > 0) {
            title = '解锁新徽章：' + badgeRes.newly[0].name
        }
        wx.showToast({ title: title, icon: 'none', duration: 2500 })
    },

    goPoster() {
        wx.navigateTo({ url: '/pages/poster/poster' })
    },

    // ---------- 学习规划入口 ----------
    goPlan() {
        wx.navigateTo({ url: '/pages/plan/plan' })
    },

    onShareAppMessage() {
        return {
            title: '每日跟读 · 粤语爱上口',
            path: '/pages/index/index'
        }
    }
})
