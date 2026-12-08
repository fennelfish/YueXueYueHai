const SUMMARY_KEY = 'yy_plan_summary'

// 星期：0=周日, 1=周一 ... 6=周六；显示顺序为周一到周日
const WEEK_ITEMS = [
    { key: 1, label: '一' },
    { key: 2, label: '二' },
    { key: 3, label: '三' },
    { key: 4, label: '四' },
    { key: 5, label: '五' },
    { key: 6, label: '六' },
    { key: 0, label: '日' }
]

const SLOT_ITEMS = [
    { key: 'm', h: 8, m: 0, label: '早上 8:00', on: true },
    { key: 'n', h: 12, m: 30, label: '中午 12:30', on: false },
    { key: 'e', h: 19, m: 30, label: '晚上 7:30', on: false }
]

Page({
    data: {
        weekDays: [],
        slots: [],
        savedPlan: null,
        hasPlan: false,
        saving: false
    },

    onLoad() {
        const weeks = WEEK_ITEMS.map(function (w) {
            return { key: w.key, label: w.label, on: false }
        })
        this.setData({
            weekDays: weeks,
            slots: SLOT_ITEMS.map(function (s) {
                return { key: s.key, h: s.h, m: s.m, label: s.label, on: s.on }
            })
        })
        this.loadSaved()
    },

    onShow() {
        this.loadSaved()
    },

    loadSaved() {
        const p = wx.getStorageSync(SUMMARY_KEY)
        this.setData({ savedPlan: p || null, hasPlan: !!p })
    },

    // 快捷选择
    presetAll() {
        this.setData({
            weekDays: this.data.weekDays.map(function (d) { return { key: d.key, label: d.label, on: true } })
        })
    },
    presetWorkday() {
        this.setData({
            weekDays: this.data.weekDays.map(function (d) {
                return { key: d.key, label: d.label, on: d.key >= 1 && d.key <= 5 }
            })
        })
    },
    presetWeekend() {
        this.setData({
            weekDays: this.data.weekDays.map(function (d) {
                return { key: d.key, label: d.label, on: d.key === 0 || d.key === 6 }
            })
        })
    },
    clearDays() {
        this.setData({
            weekDays: this.data.weekDays.map(function (d) { return { key: d.key, label: d.label, on: false } })
        })
    },

    toggleDay(e) {
        const key = Number(e.currentTarget.dataset.key)
        const weeks = this.data.weekDays.map(function (d) {
            if (d.key === key) return { key: d.key, label: d.label, on: !d.on }
            return d
        })
        this.setData({ weekDays: weeks })
    },

    toggleSlot(e) {
        const key = e.currentTarget.dataset.key
        const slots = this.data.slots.map(function (s) {
            if (s.key === key) return { key: s.key, h: s.h, m: s.m, label: s.label, on: !s.on }
            return s
        })
        this.setData({ slots: slots })
    },

    // 计算从今天起、下一个指定星期几的指定时刻
    nextTime(day, h, m) {
        const now = new Date()
        const cur = now.getDay()
        const diff = (day - cur + 7) % 7
        const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diff, h, m, 0, 0)
        if (diff === 0 && d.getTime() <= now.getTime()) d.setDate(d.getDate() + 7)
        return d
    },

    savePlan() {
        if (this.data.saving) return
        const self = this
        const days = this.data.weekDays.filter(function (d) { return d.on }).map(function (d) { return d.key })
        const slots = this.data.slots.filter(function (s) { return s.on })

        if (days.length === 0) {
            wx.showToast({ title: '请选择每周哪几天学', icon: 'none' })
            return
        }
        if (slots.length === 0) {
            wx.showToast({ title: '请选择至少一个提醒时段', icon: 'none' })
            return
        }
        if (!wx.addPhoneRepeatCalendar) {
            wx.showModal({
                title: '微信版本过低',
                content: '当前微信版本不支持写入手机日历，请升级微信后重试。',
                showCancel: false
            })
            return
        }

        const tasks = []
        days.forEach(function (day) {
            slots.forEach(function (slot) {
                tasks.push({ day: day, slot: slot })
            })
        })

        this.setData({ saving: true })
        wx.showLoading({ title: '正在写入日历…', mask: true })

        let ok = 0
        let finished = 0
        const dayLabels = ['日', '一', '二', '三', '四', '五', '六']

        function done() {
            finished++
            if (finished < tasks.length) return
            wx.hideLoading()
            self.setData({ saving: false })
            if (ok === 0) {
                wx.showModal({
                    title: '未添加成功',
                    content: '请在微信设置中允许「添加到日历」权限后重试；若此前拒绝过，需到手机设置 → 微信 → 日历 中重新开启。',
                    showCancel: false
                })
                return
            }
            const daysText = days.slice().sort(function (a, b) {
                const order = [1, 2, 3, 4, 5, 6, 0]
                return order.indexOf(a) - order.indexOf(b)
            }).map(function (d) { return '周' + dayLabels[d] }).join('、')
            const slotsText = slots.map(function (s) { return s.label }).join('、')
            const plan = {
                daysText: daysText,
                slotsText: slotsText,
                days: days,
                slots: slots.map(function (s) { return s.key }),
                count: ok,
                savedAt: Date.now()
            }
            wx.setStorageSync(SUMMARY_KEY, plan)
            self.loadSaved()
            wx.showModal({
                title: '规划已写入日历',
                content: '已添加 ' + ok + ' 条重复日程：' + daysText + ' ' + slotsText + '。到点手机日历会提醒你。',
                showCancel: false
            })
        }

        tasks.forEach(function (task) {
            const start = self.nextTime(task.day, task.slot.h, task.slot.m)
            wx.addPhoneRepeatCalendar({
                title: '粤语学习 · 跟读打卡',
                description: '按你的学习计划提醒：该练粤语啦（来自「粤语跟读打卡」）',
                startTime: Math.floor(start.getTime() / 1000),
                allDay: false,
                alarm: true,
                alarmOffset: 0,
                repeatInterval: 'week',
                success: function () { ok++ },
                fail: function () {},
                complete: done
            })
        })
    },

    clearPlan() {
        const self = this
        wx.showModal({
            title: '清空规划记录',
            content: '由于微信不支持小程序删除系统日历日程，清空后已加入手机日历的日程仍需你在手机日历里手动删除。确定继续吗？',
            confirmText: '清空记录',
            success: function (res) {
                if (!res.confirm) return
                try { wx.removeStorageSync(SUMMARY_KEY) } catch (e) {}
                self.loadSaved()
                wx.showToast({ title: '本地规划记录已清空', icon: 'none' })
            }
        })
    },

    goIndex() {
        wx.switchTab({ url: '/pages/index/index' })
    }
})
