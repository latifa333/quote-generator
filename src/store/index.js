import { createStore } from 'vuex'
import quote from './modules/quote'

export default createStore({
  modules: {
    quote
  }
})