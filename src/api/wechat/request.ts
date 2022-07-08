import { asyncto } from '@/utils/network';

/**
 * 对微信请求数统一处理
 * @param option 请求配置参数
 * @param noTips 取消拦截报错
 * @returns [ error, data ] 请求失败 error == null
 */
export default function(option: UniNamespace.RequestOptions, noTips = false) {

  const promise = new Promise((resolve, reject) => {
    uni.request(Object.assign(option, {

      // 请求成功
      success(response) {
        const { statusCode, data, errMsg } = response;
        if (statusCode === 200) {
          if (data.errcode) {
            !noTips && uni.showToast({ title: data.errmsg, icon: 'none' });
            return reject(data);
          } else {
            return resolve(data);
          }
        } else {
          !noTips && uni.showToast({ title: errMsg, icon: 'none' });
          return reject(response);
        }
      },

      // 请求错误
      fail(error) {
        const message = error.errMsg || '服务器连接错误';
        !noTips && uni.showToast({ title: message, icon: 'none' });

        return reject({ code: 500, errMsg: message });
      }

    }))
  })

  return asyncto(promise);
}



/**
 * 对微信的内置函数做处理
 * @param func 微信内置函数
 * @param noTips 取消拦截报错
 * @returns [ error, data ] 请求失败 error == null
 */
export function wechatFuncDealWith(func: Function, option = {}, noTips = false) {

  const promise = new Promise((resolve, reject) => {
    func(Object.assign(option, {
      success(res) {
        resolve(res)
      },
      fail(err) {
        !noTips && uni.showToast({ title: err.errMsg, icon: 'none' })
        reject(err)
      },
    }))
  })

  return asyncto(promise);
}