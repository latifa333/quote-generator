<template>
  <div
    v-if="quote"
    class="group relative bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-2xl shadow-2xl p-8 mb-8 border border-white/20 dark:border-slate-700/50 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02]"
  >
    <!-- Decorative gradient border -->
    <div
      class="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
    ></div>

    <div class="flex justify-between items-start mb-6">
      <span
        class="px-3 py-1.5 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/50 dark:to-purple-900/50 text-indigo-700 dark:text-indigo-300 rounded-full text-xs font-semibold tracking-wide"
      >
        {{ quote.category }}
      </span>
      <button
        @click="$emit('toggle-favorite')"
        class="text-3xl transition-all duration-300 hover:scale-125 active:scale-90"
        :class="
          isFav
            ? 'text-rose-500 animate-pulse'
            : 'text-slate-400 hover:text-rose-400'
        "
      >
        <Icon
          :icon="isFav ? 'mdi:heart' : 'mdi:heart-outline'"
          class="w-6 h-6"
        />
      </button>
    </div>

    <div class="relative">
      <div
        class="absolute -top-4 -left-2 text-6xl text-indigo-200 dark:text-indigo-800/50 font-serif opacity-50"
      >
        <Icon icon="mdi:format-quote-open" class="w-8 h-8" />
      </div>
      <p
        class="text-2xl md:text-3xl text-slate-800 dark:text-slate-100 font-light leading-relaxed mb-6 px-4"
      >
        {{ quote.text }}
      </p>
      <div
        class="absolute -bottom-4 right-2 text-6xl text-indigo-200 dark:text-indigo-800/50 font-serif opacity-50"
      >
        <Icon icon="mdi:format-quote-close" class="w-8 h-8" />
      </div>
    </div>

    <p
      class="text-right text-slate-500 dark:text-slate-400 text-lg mt-4 font-medium"
    >
      — {{ quote.author }}
    </p>

    <div class="flex gap-3 justify-end mt-8">
      <button
        @click="handleCopy"
        class="group/btn px-5 py-2.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-all duration-300 flex items-center gap-2 font-medium"
      >
        <Icon
          icon="mdi:content-copy"
          class="text-lg group-hover/btn:scale-110 transition-transform w-5 h-5"
        />
        <span>Copy</span>
      </button>
      <button
        @click="handleShare"
        class="group/btn px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-300 flex items-center gap-2 font-medium"
      >
        <Icon
          icon="mdi:share-variant"
          class="text-lg group-hover/btn:scale-110 transition-transform w-5 h-5"
        />
        <span>Share</span>
      </button>
    </div>

    <transition
      enter-active-class="transition-all duration-300"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-300"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="copied"
        class="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-800 px-6 py-3 rounded-full shadow-lg text-sm font-medium z-50 flex items-center gap-2"
      >
        <Icon icon="mdi:check-circle" class="w-5 h-5" />
        Copied to clipboard!
      </div>
    </transition>
  </div>
</template>

<script setup>
import { useClipboard } from "../composables/useClipboard";
import { Icon } from "@iconify/vue";

const props = defineProps({
  quote: Object,
  isFav: Boolean,
});

defineEmits(["toggle-favorite"]);

const { copied, copyToClipboard } = useClipboard();

const handleCopy = () => {
  const text = `"${props.quote.text}" — ${props.quote.author}`;
  copyToClipboard(text);
};

const handleShare = () => {
  const text = `"${props.quote.text}" — ${props.quote.author}`;
  if (navigator.share) {
    navigator.share({ title: "Quote", text });
  } else {
    handleCopy();
  }
};
</script>
