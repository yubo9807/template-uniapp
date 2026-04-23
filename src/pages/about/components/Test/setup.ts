import { useHook } from '@/utils/hook'

export default () => {
  useHook('onShow', () => {
    console.log('test onShow');
  })
  useHook('onHide', () => {
    console.log('test onHide');
  })
  useHook('onPageScroll', e => {
    console.log('test onPageScroll', e);
  })

  return {}
}