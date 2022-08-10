<template>
  <view class="page-about">
    about
  </view>
</template>

<script>
import { onShow } from '@/utils/uni-composition-api';
export default {
  setup() {
    onShow(() => {
      console.log('page about onshow')
    })
  },
  onShow() {
    console.log('this onshow')
  }
}
</script>

<style>

</style>