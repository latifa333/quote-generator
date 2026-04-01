export default {
  namespaced: true,
  
  state: {
    currentQuote: null,
    categories: ['inspiration', 'wisdom', 'humor', 'love', 'life'],
    selectedCategory: 'inspiration',
    favorites: JSON.parse(localStorage.getItem('favorites') || '[]'),
    loading: false,
  },
  
  mutations: {
    SET_QUOTE(state, quote) {
      state.currentQuote = quote
    },
    SET_LOADING(state, status) {
      state.loading = status
    },
    SET_CATEGORY(state, category) {
      state.selectedCategory = category
    },
    ADD_FAVORITE(state, quote) {
      if (!state.favorites.some(fav => fav.text === quote.text)) {
        state.favorites.push(quote)
        localStorage.setItem('favorites', JSON.stringify(state.favorites))
      }
    },
    REMOVE_FAVORITE(state, quoteText) {
      state.favorites = state.favorites.filter(q => q.text !== quoteText)
      localStorage.setItem('favorites', JSON.stringify(state.favorites))
    },
  },
  
  actions: {
    async fetchQuote({ commit, state }) {
      commit('SET_LOADING', true)
      try {
        const response = await fetch('http://api.quotable.io/random')
        const data = await response.json()
        commit('SET_QUOTE', {
          text: data.content,
          author: data.author,
          category: state.selectedCategory,
        })
      } catch (error) {
        try {
          const response = await fetch('https://api.adviceslip.com/advice')
          const data = await response.json()
          commit('SET_QUOTE', {
            text: data.slip.advice,
            author: 'Advice',
            category: state.selectedCategory,
          })
        } catch (err) {
          commit('SET_QUOTE', {
            text: 'Unable to fetch quote. Please check your internet connection.',
            author: 'Error',
            category: state.selectedCategory,
          })
        }
      } finally {
        commit('SET_LOADING', false)
      }
    }
  },
  
  getters: {
    isFavorite: (state) => (quoteText) => {
      return state.favorites.some(fav => fav.text === quoteText)
    },
    favoriteCount: (state) => state.favorites.length
  }
}