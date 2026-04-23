import { inject, provide } from "@vue/composition-api";
import { onHide, onLoad, onPageScroll, onShow, onReachBottom } from "uni-composition-api"

type HookConfig = {
  onLoad:        (o: AnyObject) => void
  onUnload:      Function
  onShow:        Function
  onHide:        Function
  onPageScroll:  (e: { scrollTop: number }) => void
  onReachBottom: Function
}
type HookName = keyof HookConfig
// type HookFunc = (hookName: HookName, func: Function) => {}

const ADD_HOOK_FUNC = 'addHookFunc';

/**
 * 子组件无法直接使用 uni 中的一些钩子
 * 向子组件注入一些钩子
 * 使用：引入到父组件当中，在子组件中使用 inject 添加相应的钩子
 */
export function provideHooks() {

  const hookFuncList: { name: HookName, hook: HookConfig[HookName] }[] = [];  // 收集钩子函数

  // 向子组件提供一个可以调用钩子的函数
  provide(ADD_HOOK_FUNC, <K extends HookName, V extends HookConfig[K]>(name: K, hook: V ) => {
    hookFuncList.push({ name, hook });
  })

  /**
   * 执行对应的钩子函数
   * @param hookName
   * @param params 钩子自带参数
   */
  async function performFunc(hookName: HookName, params: any = void 0) {
    await Promise.resolve();  // 在微队列中执行这些添加的钩子
    const funcList = hookFuncList.filter(val => val.name === hookName);
    funcList.forEach(val => val.hook(params));
  }


  // #region 执行对应收集到的钩子
  onLoad(option => performFunc('onLoad', option));

  onShow(() => performFunc('onShow'));

  onHide(() => performFunc('onHide'));

  onPageScroll(e => performFunc('onPageScroll', e));

  onReachBottom(() => performFunc('onReachBottom'));
  // #endregion

  return {}
}

/**
 * 子组件使用钩子
 * @param hookName 
 * @param callback 
 */
export function useHook<K extends HookName, V extends HookConfig[K]>(hookName: K, callback: V) {
  const func = inject(ADD_HOOK_FUNC) as Function;
  func && func(hookName, callback);
}
