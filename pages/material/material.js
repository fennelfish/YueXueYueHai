const data = require('../../utils/data')
const store = require('../../utils/store')
const translator = require('../../utils/translator')

// 例句自动生成模板（按词语特征轮换，均为地道粤语口吻）
const EXAMPLE_TPLS = [
    '今日学咗个新词「{T}」，即刻用佢造个句先！',
    '朋友教我讲「{T}」，原来咁样讲先够地道！',
    '「{T}」呢个讲法好正，我而家试下用佢！',
    '阿妈成日话「{T}」，我听得多都识讲喇。'
]

Page({
    data: {
        activeTab: 'slang',
        slangList: data.slangList,
        dramaQuotes: data.dramaQuotes,
        expandedId: '',
        showForm: false,
        form: {
            term: '',
            jyutping: '',
            mean: '',
            example: '',
            exampleJyutping: ''
        },
        customCount: 0
    },

    onShow() {
        this.loadList()
    },

    // 内置俚语 + 自定义素材合并展示（自定义的排前面）
    loadList() {
        const custom = store.getCustomItems()
        const merged = custom.concat(data.slangList)
        this.setData({
            slangList: merged,
            customCount: custom.length
        })
    },

    switchTab(e) {
        this.setData({
            activeTab: e.currentTarget.dataset.tab,
            expandedId: ''
        })
    },

    expandItem(e) {
        const item = e.currentTarget.dataset.item
        this.setData({
            expandedId: this.data.expandedId === item.id ? '' : item.id
        })
    },

    addToVocab(e) {
        const item = e.currentTarget.dataset.item
        const isDrama = this.data.activeTab === 'drama'
        const res = store.addVocab({
            text: item.term || item.quote,
            jyutping: item.jyutping,
            mean: item.mean || item.mandarin,
            source: isDrama ? ('港剧·' + item.show) : (item.custom ? '自定义素材' : '粤语俚语')
        })
        wx.showToast({
            title: res.added ? '已加入生词本' : '已在生词本中',
            icon: res.added ? 'success' : 'none'
        })
    },

    copyItem(e) {
        const item = e.currentTarget.dataset.item
        const text = (item.term || item.quote) + '\n' + item.jyutping
        wx.setClipboardData({
            data: text,
            success() {
                wx.showToast({ title: '已复制', icon: 'success' })
            }
        })
    },

    // ---------- 自定义素材 ----------
    openForm() {
        this.autoJyutping = false
        this.autoExample = false
        this.setData({
            showForm: true,
            form: { term: '', jyutping: '', mean: '', example: '', exampleJyutping: '' }
        })
    },

    closeForm() {
        this.setData({ showForm: false })
    },

    noop() {},

    onInput(e) {
        const field = e.currentTarget.dataset.field
        const patch = {}
        patch['form.' + field] = e.detail.value
        // 用户手动改过粤拼/例句，就不再自动覆盖
        if (field === 'jyutping' && e.detail.value) this.autoJyutping = false
        if (field === 'example' && e.detail.value) this.autoExample = false
        this.setData(patch)
        if (field === 'term') this.autoFill()
    },

    // 词语输入后自动生成粤拼和例句（用户手填过的不覆盖）
    autoFill() {
        const term = (this.data.form.term || '').trim()
        if (!term) return
        const patch = {}

        // 粤拼：词典逐字标注（简体自动转繁体查音）
        if (!this.data.form.jyutping || this.autoJyutping) {
            const t = translator.translate(term)
            if (t.jyutping) {
                patch['form.jyutping'] = t.jyutping
                this.autoJyutping = true
            }
        }

        // 例句：模板造句 + 整句粤拼
        if (!this.data.form.example || this.autoExample) {
            const tpl = EXAMPLE_TPLS[term.length % EXAMPLE_TPLS.length]
            const sentence = tpl.split('{T}').join(term)
            patch['form.example'] = sentence
            patch['form.exampleJyutping'] = translator.translate(sentence).jyutping
            this.autoExample = true
        }

        if (Object.keys(patch).length > 0) this.setData(patch)
    },

    saveCustom() {
        const f = this.data.form
        if (!f.term.trim()) {
            wx.showToast({ title: '请填写词语', icon: 'none' })
            return
        }
        // 保存前兜底：粤拼/例句为空则自动生成
        if (!f.jyutping.trim()) {
            const t = translator.translate(f.term.trim())
            if (t.jyutping) f.jyutping = t.jyutping
        }
        if (!f.example.trim()) {
            const term = f.term.trim()
            const sentence = EXAMPLE_TPLS[term.length % EXAMPLE_TPLS.length].split('{T}').join(term)
            f.example = sentence
            f.exampleJyutping = translator.translate(sentence).jyutping
        }
        const res = store.addCustomItem({
            term: f.term.trim(),
            jyutping: f.jyutping.trim(),
            mean: f.mean.trim(),
            example: f.example.trim(),
            exampleJyutping: f.exampleJyutping.trim()
        })
        if (res.added) {
            this.setData({ showForm: false })
            this.loadList()
            wx.showToast({ title: '已加入素材库', icon: 'success' })
        } else {
            wx.showToast({ title: '这个词已经在素材库里了', icon: 'none' })
        }
    },

    deleteCustom(e) {
        const item = e.currentTarget.dataset.item
        const self = this
        wx.showModal({
            title: '删除素材',
            content: '确定删除「' + item.term + '」吗？',
            confirmColor: '#D1402A',
            success(res) {
                if (res.confirm) {
                    store.removeCustomItem(item.id)
                    self.loadList()
                    self.setData({ expandedId: '' })
                    wx.showToast({ title: '已删除', icon: 'success' })
                }
            }
        })
    },

    onShareAppMessage() {
        return {
            title: '粤语俚语与港剧经典台词素材库',
            path: '/pages/material/material'
        }
    }
})
