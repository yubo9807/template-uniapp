import env from "@/env";
import { asyncto } from "@/utils/network";

/**
 * 请求拦截
 * @param option 请求配置参数
 * @param noTips 取消拦截报错
 */
export default (option: UniNamespace.RequestOptions, noTips = false) => {

  if (!option.url.startsWith('http')) {
    option.url = env.BASE_API + option.url;
  }

  // 响应拦截
  const promise = new Promise((resolve, reject) => {
    uni.request(Object.assign(option, {

      // 请求成功
      success(response) {
        let contentType = response.header['content-type'];
        // #ifdef MP-WEIXIN
        contentType = response.header['Content-Type'];
        // #endif
        if (contentType.includes('text/html;')) {
          !noTips && uni.showToast({ title: 'Content-Type:' + contentType, icon: 'none' });
          return reject(response);
        }

        const { statusCode, data } = response;
        if (statusCode === 200) {

          // 按后端约定数据全局报错
          if (data.code === 401) {
            uni.showToast({ title: data.msg || '登录过期', icon: 'none' });
            uni.reLaunch({ url: '/pages/login/login' });
            return reject(response);
          }

          return resolve(data);
        } else {
          !noTips && uni.showToast({ title: response.data || '服务器连接错误', icon: 'none' })
          console.error(response);
          return reject(response);
        }
      },

      // 请求错误
      fail(error) {
        console.error(error)
        const message = error.errMsg || '服务器连接错误';
        !noTips && uni.showToast({ title: message, icon: 'none' });

        return reject({ code: error.errno || 500, errMsg: message });
      }

    }));
  })

  return asyncto(promise);

}
