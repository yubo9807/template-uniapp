import { createStore } from "./_store";

export const APPID = 'wxaec835f2bd3fc7c2';
export const SECRET = 'e0d627ae4a4450801e0d66849faaff8e';

interface State {
  isLogin: 0 | 1 | 2  // 0: 未登录，1: 已登陆，2: 已退出
  role: number | null,
  info: any
}
const state: State = {
  isLogin: 0,
  role: null,
  info: {}
}

const actions = {
  /**
   * 微信授权
   */
  login() {},

  /**
   * 退出
   */
  logout() {}
}

export default createStore(state, actions);
