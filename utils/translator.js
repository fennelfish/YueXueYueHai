// 普通话 -> 粤语 本地翻译引擎（词典 + 全字库粤拼标注，离线可用）
const data = require('./data')
const dict = require('./dict')

// 惰性缓存：按长度排序的键表
let sortedPhraseKeys = null
let sortedWordKeys = null

function translate(text) {
  const source = (text || '').trim()
  if (!source) {
    return { cantonese: '', jyutping: '', note: '请输入要翻译的内容' }
  }

  if (!sortedPhraseKeys) {
    sortedPhraseKeys = Object.keys(data.phraseMap).sort(function (a, b) {
      return b.length - a.length
    })
    sortedWordKeys = Object.keys(data.wordMap).sort(function (a, b) {
      return b.length - a.length
    })
  }

  // 1) 整句/短语精确匹配
  const exact = data.phraseMap[source]
  if (exact) {
    return { cantonese: exact.cantonese, jyutping: exact.jyutping, note: '精确匹配' }
  }

  // 2) 从左到右最长匹配：短语转换 -> 单词注音 -> 单字粤拼兜底
  let remain = source
  const outWords = []
  const outJyut = []
  let guard = 0

  while (remain.length > 0 && guard < 500) {
    guard++
    let matched = false

    // 先尝试短语（粤语写法不同的词）
    for (let i = 0; i < sortedPhraseKeys.length; i++) {
      const k = sortedPhraseKeys[i]
      if (remain.indexOf(k) === 0) {
        outWords.push(data.phraseMap[k].cantonese)
        outJyut.push(data.phraseMap[k].jyutping)
        remain = remain.slice(k.length)
        matched = true
        break
      }
    }
    if (matched) continue

    // 再尝试单词（写法相同，直接标注粤拼）
    for (let i = 0; i < sortedWordKeys.length; i++) {
      const k = sortedWordKeys[i]
      if (remain.indexOf(k) === 0) {
        outWords.push(k)
        outJyut.push(data.wordMap[k])
        remain = remain.slice(k.length)
        matched = true
        break
      }
    }
    if (matched) continue

    // 兜底：全字库粤拼标注（2.7 万字，简体自动转繁体查音）
    const ch = remain.charAt(0)
    const jyut = dict.charJyutping(ch)
    outWords.push(ch)
    if (jyut) outJyut.push(jyut)
    remain = remain.slice(1)
  }

  const cantonese = outWords.join('')
  const jyutping = outJyut.join(' ')
  const converted = outWords.length > 0 && outJyut.length > 0
  let note
  if (!converted) {
    note = '暂无对应粤语，已保留原文'
  } else if (cantonese === source) {
    note = '粤语写法与普通话相同，已标注粤拼'
  } else {
    note = '词典辅助翻译，仅供参考'
  }
  return {
    cantonese: cantonese,
    jyutping: jyutping,
    note: note
  }
}

// 按日期取今日课程（按天数取模循环）
function lessonOfToday() {
  const now = new Date()
  const start = new Date(now.getFullYear(), 0, 0)
  const dayOfYear = Math.floor((now - start) / 86400000)
  const idx = dayOfYear % data.lessons.length
  return data.lessons[idx]
}

function lessonByIndex(i) {
  const len = data.lessons.length
  return data.lessons[((i % len) + len) % len]
}

module.exports = {
  translate,
  lessonOfToday,
  lessonByIndex
}
