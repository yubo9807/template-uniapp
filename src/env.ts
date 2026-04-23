
const DEVELOPMENT = 'development';
const PRODUCTION  = 'production';
const DEVELOP     = 'develop';      // 开发环境
const TRIAL       = 'trial';        // 体验版
const RELEASE     = 'release';      // 正式环境

const NODE_ENV = process.env.NODE_ENV;
// let visitOrigin = (function () {
//   const config = {
//     [DEVELOPMENT]: 'https://dev-pigindustry.boyachain.cn',
//     [PRODUCTION]:  'https://piggpt.boyachain.cn',
//   }
//   return config[NODE_ENV];
// }())

let visitOrigin = '';
let WECHAT_ENV  = '';
// #ifdef MP-WEIXIN
// @ts-ignore
WECHAT_ENV = __wxConfig.envVersion;
visitOrigin = (function () {
  const config = {
    [DEVELOP]: 'http://trail.hpyyb.cn',
    [TRIAL]:   'http://trail.hpyyb.cn',
    [RELEASE]: 'https://piggpt.hogdata.cn',
  };
  return config[WECHAT_ENV];
}())
// #endif


// 生产环境
const env = {

  NODE_ENV,
  WECHAT_ENV,

  VISIT_ORIGIN: visitOrigin,
  BASE_API:     visitOrigin + '/trail',

};

export default Object.freeze(env);
