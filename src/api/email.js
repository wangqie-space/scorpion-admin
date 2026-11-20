import http from '@/utils/request'

/**
 * 发送绑定/更换邮箱验证码
 * @param {Object} params 新邮箱
 * @returns {Promise}
 */
export const emailCodeSendApi = (params) => http.post('/admin/email/code', params)
