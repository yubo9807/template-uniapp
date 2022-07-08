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
        if (response.header && response.header['Content-Type'].includes('text/html;')) {
          !noTips && uni.showToast({ title: 'Content-Type:' + response.header['Content-Type'], icon: 'none' });
          return reject(response);
        }

        if (response.statusCode) {
          const { data, status } = response;

          // 按后端约定数据全局报错
          if (status !== 200 && !noTips) {
            uni.showToast({ title: data.message, icon: 'none' });
            return reject(data);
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
