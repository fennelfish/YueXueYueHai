// 本地存储封装：打卡记录、生词本、徽章、用户资料、统计计数
const KEYS = {
  CHECKINS: 'yy_checkins',
  VOCAB: 'yy_vocab',
  BADGES: 'yy_badges',
  PROFILE: 'yy_profile',
  STATS: 'yy_stats',
  RECORDINGS: 'yy_recordings',
  CUSTOM_MATERIAL: 'yy_custom_material'
}

function read(key, fallback) {
  try {
    const value = wx.getStorageSync(key)
    if (value === '' || value === null || value === undefined) return fallback
    return value
  } catch (e) {
    return fallback
  }
}

function write(key, value) {
  try {
    wx.setStorageSync(key, value)
    return true
  } catch (e) {
    return false
  }
}

function pad(n) {
  return n < 10 ? '0' + n : '' + n
}

function dateKey(date) {
  const d = date || new Date()
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
}

// 打卡记录：以日期为 key
function getCheckins() {
  return read(KEYS.CHECKINS, {})
}

function saveCheckin(lessonId, hasRecording) {
  const map = getCheckins()
  const key = dateKey()
  const isNew = !map[key]
  map[key] = {
    lessonId: lessonId,
    hasRecording: !!hasRecording,
    time: Date.now()
  }
  write(KEYS.CHECKINS, map)
  bump('totalCheckins')
  if (hasRecording) bump('totalRecordings')
  return { isNew: isNew, map: map }
}

function getTodayCheckin() {
  return getCheckins()[dateKey()] || null
}

// 连续打卡天数（含今天）
function calcStreak() {
  const map = getCheckins()
  const today = new Date()
  let streak = 0
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  while (true) {
    const key = dateKey(cursor)
    if (map[key]) {
      streak++
      cursor.setDate(cursor.getDate() - 1)
    } else {
      break
    }
  }
  return streak
}

function totalCheckins() {
  const map = getCheckins()
  return Object.keys(map).length
}

// 最近 N 天的打卡状态，供日历条展示
function recentDays(n) {
  const map = getCheckins()
  const list = []
  const today = new Date()
  const week = ['日', '一', '二', '三', '四', '五', '六']
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i)
    const key = dateKey(d)
    list.push({
      key: key,
      day: d.getDate(),
      week: week[d.getDay()],
      done: !!map[key],
      isToday: i === 0
    })
  }
  return list
}

// 生词本
function getVocab() {
  return read(KEYS.VOCAB, [])
}

function addVocab(item) {
  const list = getVocab()
  const exist = list.find(function (v) {
    return v.text === item.text
  })
  if (exist) return { added: false, list: list }
  list.unshift({
    id: 'V' + Date.now(),
    text: item.text,
    jyutping: item.jyutping || '',
    mean: item.mean || '',
    source: item.source || '',
    time: Date.now()
  })
  write(KEYS.VOCAB, list)
  bump('totalVocab')
  return { added: true, list: list }
}

function removeVocab(id) {
  const list = getVocab().filter(function (v) {
    return v.id !== id
  })
  write(KEYS.VOCAB, list)
  return list
}

// 用户资料
function getProfile() {
  return read(KEYS.PROFILE, {
    loggedIn: false,
    nickname: '',
    avatarUrl: ''
  })
}

function saveProfile(profile) {
  write(KEYS.PROFILE, profile)
  return profile
}

// 统计计数
function getStats() {
  return read(KEYS.STATS, {
    totalCheckins: 0,
    totalRecordings: 0,
    totalVocab: 0,
    totalTranslations: 0,
    totalShares: 0
  })
}

function bump(field) {
  const stats = getStats()
  if (typeof stats[field] !== 'number') stats[field] = 0
  stats[field] += 1
  write(KEYS.STATS, stats)
  return stats
}

// 徽章：返回已解锁徽章 id 数组
function getEarnedBadges() {
  return read(KEYS.BADGES, [])
}

function evaluateBadges(badgeDefs) {
  const stats = getStats()
  const streak = calcStreak()
  const vocabCount = getVocab().length
  const checkinCount = totalCheckins()
  const rules = {
    B01: checkinCount >= 1,
    B02: stats.totalRecordings >= 1,
    B03: streak >= 3,
    B04: streak >= 7,
    B05: vocabCount >= 10,
    B06: stats.totalTranslations >= 20,
    B07: stats.totalShares >= 5,
    B08: checkinCount >= 30
  }
  const earned = getEarnedBadges()
  const newly = []
  for (let i = 0; i < badgeDefs.length; i++) {
    const b = badgeDefs[i]
    if (rules[b.id] && earned.indexOf(b.id) === -1) {
      earned.push(b.id)
      newly.push(b)
    }
  }
  if (newly.length > 0) write(KEYS.BADGES, earned)
  return { earned: earned, newly: newly }
}

// 自定义素材（用户自己添加的俚语词条）
function getCustomItems() {
  return read(KEYS.CUSTOM_MATERIAL, [])
}

function addCustomItem(item) {
  const list = getCustomItems()
  const exist = list.find(function (v) {
    return v.term === item.term
  })
  if (exist) return { added: false, list: list }
  list.unshift({
    id: 'C' + Date.now(),
    term: item.term,
    jyutping: item.jyutping || '',
    mean: item.mean || '',
    example: item.example || '',
    exampleJyutping: item.exampleJyutping || '',
    tag: '自定义',
    custom: true,
    time: Date.now()
  })
  write(KEYS.CUSTOM_MATERIAL, list)
  bump('totalCustom')
  return { added: true, list: list }
}

function removeCustomItem(id) {
  const list = getCustomItems().filter(function (v) {
    return v.id !== id
  })
  write(KEYS.CUSTOM_MATERIAL, list)
  return list
}

function resetAll() {
  const keys = [KEYS.CHECKINS, KEYS.VOCAB, KEYS.BADGES, KEYS.PROFILE, KEYS.STATS, KEYS.RECORDINGS, KEYS.CUSTOM_MATERIAL]
  for (let i = 0; i < keys.length; i++) {
    try { wx.removeStorageSync(keys[i]) } catch (e) {}
  }
}

module.exports = {
  KEYS,
  dateKey,
  getCheckins,
  saveCheckin,
  getTodayCheckin,
  calcStreak,
  totalCheckins,
  recentDays,
  getVocab,
  addVocab,
  removeVocab,
  getProfile,
  saveProfile,
  getStats,
  bump,
  getEarnedBadges,
  evaluateBadges,
  getCustomItems,
  addCustomItem,
  removeCustomItem,
  resetAll
}
