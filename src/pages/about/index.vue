<template>
  <view class="page-about">
    about

    <view class="item" v-for="item, i in list" :key="i">{{ item.name }}</view>

    <Test />

  </view>
</template>

<script lang='ts'>
import Test from './components/Test/index.vue'
import setup from './setup'
export default {
  components: {
    Test,
  },
  setup,
}
</script>
