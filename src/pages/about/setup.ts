import { api_test } from "@/api/test"
import { provideHooks } from "@/utils/hook"
import { ref } from "@vue/composition-api"
import { onShow } from "uni-composition-api"
import env from "@/env"
console.log(env);

export default () => {
  provideHooks();

  const list = ref([]);

  onShow(async () => {
    const [err, res] = await api_test({
      filename: '/note/plvue',
      isRecursion: false,
    });
    if (err) return;
    list.value = res.data;
  })

  return {
    list,
  }
}