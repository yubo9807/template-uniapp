<template>
  <view class="page-about">
    about
  </view>
</template>

<script lang='ts'>
import { onShow } from 'uni-composition-api';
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