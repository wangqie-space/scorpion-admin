import http from '@/utils/request'

/**
 * 发送绑定/更换邮箱验证码
 * @param {Object} params 新邮箱
 * @returns {Promise}
 */
export const emailCodeSendApi = (params) => http.post('/admin/email/code', params)

/**
 * 发送重置密码验证码（收件邮箱取当前账号绑定的邮箱）
 * @returns {Promise}
 */
export const emailResetCodeSendApi = () => http.post('/admin/email/password-code')
