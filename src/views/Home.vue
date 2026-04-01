<template>
  <div class="max-w-4xl mx-auto px-4 py-12">
    <div class="text-center mb-10">
      <h1
        class="text-5xl md:text-6xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 dark:from-indigo-400 dark:via-purple-400 dark:to-indigo-400 bg-clip-text text-transparent mb-4 animate-gradient"
      >
        Random Quote Generator
      </h1>
      <p class="text-slate-600 dark:text-slate-400 text-lg">
        Discover wisdom, one quote at a time
      </p>
    </div>

    <CategoryFilter
      :categories="categories"
      :selected="selectedCategory"
      @change="changeCategory"
    />

    <div class="flex justify-center mb-8">
      <button
        @click="fetchNewQuote"
        :disabled="loading"
        class="relative group px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-2xl font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-2xl hover:shadow-indigo-500/25 hover:scale-105 active:scale-95"
      >
        <span class="relative z-10 flex items-center gap-2">
          <Icon
            v-if="loading"
            icon="mdi:loading"
            class="animate-spin w-5 h-5"
          />
          <Icon v-else icon="mdi:sparkles" class="w-5 h-5" />
          {{
            loading
              ? `Finding ${selectedCategory}...`
              : `Get Random ${selectedCategory} Quote`
          }}
        </span>
        <div
          class="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        ></div>
      </button>
    </div>

    <QuoteCard
      :quote="currentQuote"
      :isFav="isFavorite(currentQuote?.text)"
      @toggle-favorite="toggleFavorite"
    />

    <div v-if="!currentQuote && !loading" class="text-center py-16">
      <Icon icon="mdi:book-open-page-variant" class="text-6xl mb-4 mx-auto" />
      <p class="text-slate-500 dark:text-slate-400">
        Click the button above to get your first quote!
      </p>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useStore } from "vuex";
import CategoryFilter from "../components/CategoryFilter.vue";
import QuoteCard from "../components/QuoteCard.vue";
import { Icon } from "@iconify/vue";

const store = useStore();

const currentQuote = computed(() => store.state.quote.currentQuote);
const categories = computed(() => store.state.quote.categories);
const selectedCategory = computed(() => store.state.quote.selectedCategory);
const loading = computed(() => store.state.quote.loading);

const fetchNewQuote = () => store.dispatch("quote/fetchQuote");
const changeCategory = (category) => {
  store.commit("quote/SET_CATEGORY", category);
  fetchNewQuote();
};

const toggleFavorite = () => {
  const quote = currentQuote.value;
  const isFav = store.getters["quote/isFavorite"](quote.text);

  if (isFav) {
    store.commit("quote/REMOVE_FAVORITE", quote.text);
  } else {
    store.commit("quote/ADD_FAVORITE", quote);
  }
};

const isFavorite = (quoteText) => {
  return quoteText ? store.getters["quote/isFavorite"](quoteText) : false;
};

// Initial fetch
onMounted(() => {
  fetchNewQuote();
});
</script>

<style scoped>
@keyframes gradient {
  0%,
  100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

.animate-gradient {
  background-size: 200% auto;
  animation: gradient 3s ease infinite;
}
</style>
