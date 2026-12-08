const store = require('../../utils/store')
const data = require('../../utils/data')

Page({
    data: {
        list: [],
        displayList: [],
        keyword: '',
        showModal: false,
        form: { text: '', jyutping: '', mean: '' }
    },

    onShow() {
        this.refresh()
    },

    refresh() {
        const list = store.getVocab()
        this.setData({ list: list })
        this.filterList(list, this.data.keyword)
    },

    onSearch(e) {
        const kw = e.detail.value
        this.setData({ keyword: kw })
        this.filterList(this.data.list, kw)
    },

    filterList(list, kw) {
        const key = (kw || '').trim().toLowerCase()
        if (!key) {
            this.setData({ displayList: list })
            return
        }
        const filtered = list.filter(function (v) {
            return (v.text || '').toLowerCase().indexOf(key) !== -1 ||
                (v.jyutping || '').toLowerCase().indexOf(key) !== -1 ||
                (v.mean || '').toLowerCase().indexOf(key) !== -1
        })
        this.setData({ displayList: filtered })
    },

    clearSearch() {
        this.setData({ keyword: '' })
        this.filterList(this.data.list, '')
    },

    playWord(e) {
        const item = e.currentTarget.dataset.item
        wx.showToast({
            title: item.text + ' · ' + item.jyutping,
            icon: 'none',
            duration: 2000
        })
    },

    onLongPress(e) {
        const item = e.currentTarget.dataset.item
        const self = this
        wx.showModal({
            title: '删除生词',
            content: '确定要删除「' + item.text + '」吗？',
            confirmColor: '#D1402A',
            success(res) {
                if (res.confirm) {
                    store.removeVocab(item.id)
                    self.refresh()
                    wx.showToast({ title: '已删除', icon: 'success' })
                }
            }
        })
    },

    showAddModal() {
        this.setData({
            showModal: true,
            form: { text: '', jyutping: '', mean: '' }
        })
    },

    hideModal() {
        this.setData({ showModal: false })
    },

    noop() {},

    onModalInput(e) {
        const field = e.currentTarget.dataset.field
        const value = e.detail.value
        this.setData({ ['form.' + field]: value })
    },

    confirmAdd() {
        const form = this.data.form
        if (!form.text.trim()) {
            wx.showToast({ title: '请输入粤语词', icon: 'none' })
            return
        }
        const res = store.addVocab({
            text: form.text.trim(),
            jyutping: form.jyutping.trim(),
            mean: form.mean.trim(),
            source: '手动添加'
        })
        if (res.added) {
            store.evaluateBadges(data.badges)
            this.hideModal()
            this.refresh()
            wx.showToast({ title: '已添加', icon: 'success' })
        } else {
            wx.showToast({ title: '该词已在生词本中', icon: 'none' })
        }
    }
})
