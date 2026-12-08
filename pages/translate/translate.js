const translator = require('../../utils/translator')
const store = require('../../utils/store')
const data = require('../../utils/data')

Page({
    data: {
        inputText: '',
        result: {},
        quickPhrases: [
            '早上好',
            '谢谢',
            '吃饭了吗',
            '多少钱',
            '你在哪里',
            '好久不见',
            '没关系',
            '漂亮'
        ]
    },

    onInput(e) {
        this.setData({ inputText: e.detail.value })
    },

    usePhrase(e) {
        const text = e.currentTarget.dataset.text
        this.setData({ inputText: text })
        this.doTranslate()
    },

    clearAll() {
        this.setData({ inputText: '', result: {} })
    },

    doTranslate() {
        const text = this.data.inputText
        if (!text.trim()) {
            wx.showToast({ title: '请输入内容', icon: 'none' })
            return
        }
        const result = translator.translate(text)
        this.setData({ result: result })

        // 统计翻译次数并检查徽章
        store.bump('totalTranslations')
        store.evaluateBadges(data.badges)
    },

    copyResult() {
        const text = this.data.result.cantonese
        if (!text) return
        wx.setClipboardData({
            data: text,
            success() {
                wx.showToast({ title: '已复制', icon: 'success' })
            }
        })
    },

    speakResult() {
        wx.showToast({
            title: '粤拼：' + this.data.result.jyutping,
            icon: 'none',
            duration: 2500
        })
    },

    saveWord() {
        const r = this.data.result
        if (!r.cantonese) return
        const res = store.addVocab({
            text: r.cantonese,
            jyutping: r.jyutping,
            mean: this.data.inputText,
            source: '普粤翻译'
        })
        wx.showToast({
            title: res.added ? '已加入生词本' : '已在生词本中',
            icon: res.added ? 'success' : 'none'
        })
    },

    onShareAppMessage() {
        return {
            title: '普粤翻译 · 普通话一键转地道粤语',
            path: '/pages/translate/translate'
        }
    }
})
