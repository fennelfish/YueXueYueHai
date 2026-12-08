const data = require('../../utils/data')
const store = require('../../utils/store')

Page({
    data: {
        badges: [],
        earnedCount: 0,
        percent: 0
    },

    onShow() {
        const res = store.evaluateBadges(data.badges)
        const earned = res.earned
        // 在 JS 中预计算解锁状态，WXML 不做函数调用
        const list = data.badges.map(function (b) {
            return {
                id: b.id,
                name: b.name,
                icon: b.icon,
                desc: b.desc,
                color: b.color,
                isEarned: earned.indexOf(b.id) !== -1
            }
        })
        this.setData({
            badges: list,
            earnedCount: earned.length,
            percent: Math.round(earned.length / data.badges.length * 100)
        })
    }
})
