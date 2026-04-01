<template>
  <div class="max-w-4xl mx-auto px-4 py-12">
    <div class="text-center mb-12">
      <h1
        class="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent mb-4"
      >
        Favorite Quotes
      </h1>
      <p class="text-slate-600 dark:text-slate-400">
        Your collection of inspiring words
      </p>
    </div>

    <div v-if="favorites.length === 0" class="text-center py-20">
      <Icon
        icon="mdi:bookshelf"
        class="mb-4 mx-auto"
        :style="{ fontSize: '3rem', color: isDark ? 'white' : '#4b5563' }"
      />
      <p class="text-slate-500 dark:text-slate-400 text-lg">
        No favorites yet. Go add some quotes!
      </p>
      <router-link
        to="/"
        class="inline-block mt-6 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl hover:shadow-lg transition-all duration-300"
      >
        Get Your First Quote
      </router-link>
    </div>

    <div v-else class="space-y-6">
      <transition-group name="fade" tag="div" class="space-y-6">
        <div
          v-for="quote in favorites"
          :key="quote.text"
          class="group relative bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-500 hover:scale-[1.01] border border-white/20 dark:border-slate-700/50"
        >
          <div class="flex justify-between items-start mb-3">
            <span
              class="px-3 py-1.5 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/50 dark:to-purple-900/50 text-indigo-700 dark:text-indigo-300 rounded-full text-xs font-semibold"
            >
              {{ quote.category }}
            </span>
            <button
              @click="removeFavorite(quote.text)"
              class="text-2xl text-slate-400 hover:text-rose-500 transition-all duration-300 hover:scale-110 active:scale-90"
            >
              <Icon icon="mdi:delete" class="w-5 h-5" />
            </button>
          </div>

          <p
            class="text-xl text-slate-800 dark:text-slate-100 italic leading-relaxed mb-4"
          >
            "{{ quote.text }}"
          </p>

          <p class="text-right text-slate-500 dark:text-slate-400 font-medium">
            — {{ quote.author }}
          </p>

          <div class="flex gap-3 justify-end mt-4">
            <button
              @click="copyQuote(quote)"
              class="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-all duration-300 text-sm font-medium flex items-center gap-2"
            >
              <Icon icon="mdi:content-copy" class="w-4 h-4" />
              Copy
            </button>
            <router-link
              to="/"
              class="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg hover:shadow-lg transition-all duration-300 text-sm font-medium"
            >
              Get More Quotes
            </router-link>
          </div>
        </div>
      </transition-group>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useStore } from "vuex";
import { useClipboard } from "../composables/useClipboard";
import { Icon } from "@iconify/vue";

const store = useStore();
const { copyToClipboard } = useClipboard();

const favorites = computed(() => store.state.quote.favorites);

const removeFavorite = (quoteText) => {
  store.commit("quote/REMOVE_FAVORITE", quoteText);
};

const copyQuote = (quote) => {
  const text = `"${quote.text}" — ${quote.author}`;
  copyToClipboard(text);
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
