import Vue from 'vue';
import Vuex from 'vuex';
import user from './modules/user';
import viewport from './modules/viewport';

Vue.use(Vuex);

const store = new Vuex.Store({
  modules: {
    user,
    viewport
  },
})

export default store;