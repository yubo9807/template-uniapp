import request from './request';
import { APPID, SECRET } from '@/store/modules/user';

const BASE_WECHAT_URL = 'https://api.weixin.qq.com';

/**
 * 获取token
 */
export function api_getAccessToken() {
  return request({
    url: `${BASE_WECHAT_URL}/cgi-bin/token`,
    method: 'GET',
    data: {
      grant_type: 'client_credential',
      appid: APPID,
      secret: SECRET
    }
  })
}

/**
 * 微信登录
 */
export async function api_wechatLogin() {
  const { code } = await wx.login();
  return request({
    url: `${BASE_WECHAT_URL}/sns/jscode2session?appid=APPID&secret=SECRET&js_code=JSCODE&grant_type=authorization_code`,
    data: {
      appid: APPID,
      secret: SECRET,
      js_code: code,
      grant_type: 'authorization_code',
    }
  })
}

/**
 * 获取手机号
 */
export function api_getPhoneNumber(data) {
  return request({
    url: `${BASE_WECHAT_URL}/wxa/business/getuserphonenumber`,
    method: 'POST',
    data
  })
}