import { provide } from "@vue/composition-api";
import { onHide, onLoad, onPageScroll, onShow } from "uni-composition-api"


export type HookName = 'onLoad' | 'onShow' | 'onHide' | 'onPageScroll'
export type HookItem = {
  name: HookName
  hook: Function
}
export type HookFunc = (hookName: HookName, func: Function) => {}

export const ADD_HOOK_FUNC = 'addHookFunc';

/**
 * 子组件无法直接使用 uni 中的一些钩子
 * 向子组件注入一些钩子
 * 使用：引入到父组件当中，在子组件中使用 inject 添加相应的钩子
 */
export default () => {

  const hookFuncList: HookItem[] = [];  // 收集钩子函数

  // 向子组件提供一个可以调用钩子的函数
  provide(ADD_HOOK_FUNC, (name: HookName, hook: Function) => {
    hookFuncList.push({ name, hook });
  })

  const promise = Promise.resolve();

  /**
   * 执行对应的钩子函数
   * @param hookName
   * @param params 钩子自带参数
   */
  async function performFunc(hookName: HookName, params: any = void 0) {
    await promise;  // 在微队列中执行这些添加的钩子
    const funcList = hookFuncList.filter(val => val.name === hookName);
    funcList.forEach(val => val.hook(params));
  }


  // #region 执行对应收集到的钩子
  onLoad(option => performFunc('onLoad', option));

  onShow(() => performFunc('onShow'));

  onHide(() => performFunc('onHide'));

  onPageScroll(e => performFunc('onPageScroll', e));
  // #endregion


  return {}
}