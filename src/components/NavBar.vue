<template>
  <nav
    class="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <div class="flex items-center space-x-1">
          <router-link
            to="/"
            class="relative group px-4 py-2 text-slate-600 dark:text-slate-300 font-medium transition-all duration-300 hover:text-indigo-600 dark:hover:text-indigo-400"
            active-class="text-indigo-600 dark:text-indigo-400"
          >
            <span>Random Quote</span>
            <span
              class="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300 group-hover:w-full"
            ></span>
          </router-link>
          <router-link
            to="/favorites"
            class="relative group px-4 py-2 text-slate-600 dark:text-slate-300 font-medium transition-all duration-300 hover:text-indigo-600 dark:hover:text-indigo-400"
            active-class="text-indigo-600 dark:text-indigo-400"
          >
            <span>Favorites</span>
            <span
              class="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300 group-hover:w-full"
            ></span>
            <span
              v-if="favoriteCount > 0"
              class="ml-1.5 inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
            >
              {{ favoriteCount }}
            </span>
          </router-link>
        </div>

        <button
          @click="toggleDarkMode"
          class="relative w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xl transition-all duration-300 hover:scale-110 hover:rotate-12"
        >
          <div
            class="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"
          ></div>
          <Icon
            :icon="isDark ? 'solar:sun-bold' : 'solar:moon-bold'"
            class="relative w-5 h-5"
            :class="isDark ? 'text-white' : ''"
          />
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { computed } from "vue";
import { useStore } from "vuex";
import { useDarkMode } from "../composables/useDarkMode";
import { Icon } from "@iconify/vue";

const store = useStore();
const { isDark, toggleDarkMode } = useDarkMode();
const favoriteCount = computed(() => store.getters["quote/favoriteCount"]);
</script>
