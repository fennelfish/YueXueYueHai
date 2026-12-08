// WorkBuddy 云服务初始化（全应用共用这一个 client）
// endpoint / publishableKey 来自云服务开通时返回的 publicConfig
// 注意：endpoint 不要写死域名以外的形式，也不要从别处读取
const { createMiniProgramWorkBuddyCloud } = require('@tencent-ai/workbuddy-cloud-sdk/miniprogram')
const { createDiagnosticWx } = require('./workbuddy-cloud-diagnostics')

const cloud = createMiniProgramWorkBuddyCloud({
  endpoint: 'https://mp-api.app.workbuddy.host',
  publishableKey: 'wbpk_BYXCEA8YilX1CBgiAFi4fb_GJvZitweL1iDU7rQ8CNQyrOBZN1lWxPI',
  wx: createDiagnosticWx(wx)
})

module.exports = { cloud }
