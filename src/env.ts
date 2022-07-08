
let visiteOrigin = 'http://hpyyb.cn';



// 生产环境
const env: any = {

  NODE_ENV: process.env.NODE_ENV,

  VISIT_ORIGIN: visiteOrigin,

  BASE_API: visiteOrigin + '/mall-web',

};



// 开发环境
if (process.env.NODE_ENV === 'development') {

  visiteOrigin = 'http://10.0.5.42:8002';
  
  Object.assign(env, {

    BASE_API: visiteOrigin + '/mall-web',

  })

}



export default Object.freeze(env);
