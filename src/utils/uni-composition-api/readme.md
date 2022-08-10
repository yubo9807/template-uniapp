# 对 uni-composition-api 源码的修复

原文档使用方法：https://www.npmjs.com/package/uni-composition-api

> github 上的仓库已变为只读，所以没办法提 issues

## 注意事项

- 必须要在 App.vue 中使用 Vue.extend
- 页面或子组件直接使用，不需要像原文档一样使用 defineComponent

```js
import Vue from 'vue';
export default Vue.extend({  // 必须要使用 Vue.extend
  mpType: 'app',
});
```

```js
import { ref } from '@vue/composition-api'
import { onLoad } from '@/utils/uni-composition-api';
export default {
	setup() {
		
		const count = ref(0)
		onLoad(() => {
      count.value ++
			console.log('onload', count.value)  //--> 1
    })

		return {
			count
		}
	}
};
```
