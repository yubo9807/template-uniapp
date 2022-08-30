

/**
 * 获取环境
 * @returns wxapp 小程序环境
 * @returns wxh5 公众号环境
 * @returns browser 浏览器环境
 * @returns app APP环境
 */
export function getENVIR(): string {
  if (!navigator) return 'wxapp';  // 在开发工具中会报错

  const ua = navigator.userAgent.toLowerCase();
  const isWeixin = ua.indexOf('micromessenger') !== -1;
  const isInApp = /(^|;\s)app\//.test(ua);
  if (isWeixin) {
    if ((window as any).__wxjs_environment === 'miniprogram') {
      return 'wxapp';
    } else {
      return 'wxh5';
    }
  } else {
    if (!isInApp) {
      return 'browser';
    } else {
      return 'app';
    }
  }
}
