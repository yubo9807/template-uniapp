<template>
  <view class="chart">
    <EcCanvas @init="initChart"></EcCanvas>
  </view>
</template>

<script lang='ts'>
import * as echarts from '@/components/ec-canvas/echarts';
import EcCanvas from '@/components/ec-canvas/index.vue';
import option from './option';
export default {
  components: {
    EcCanvas
  },
  setup() {
    let chart = null;
    function initChart({ canvas, width, height, dpr }) {
      chart = echarts.init(canvas, null, {
        width: width,
        height: height,
        devicePixelRatio: dpr
      })
      chart.setOption(option);
      canvas.setChart(chart);
    }

    setTimeout(() => {
      option.series[0].data[0] = 1100
      chart.setOption(option);
    }, 2000)

    return {
      initChart
    }
  },
}
</script>

<style lang="scss" scoped>
.chart {
  height: 366rpx;
}
</style>