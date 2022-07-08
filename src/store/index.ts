import { Store } from 'vuex';
import user from './modules/user';

const store: any = new Store({
  modules: {
    user
  }
})

export default store;