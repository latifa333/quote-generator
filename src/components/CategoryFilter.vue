<template>
  <div class="flex flex-wrap gap-2 justify-center mb-8">
    <button
      v-for="cat in categories"
      :key="cat"
      @click="$emit('change', cat)"
      :class="[
        'px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300',
        selected === cat
          ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/25 scale-105'
          : 'bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:scale-105 border border-slate-200 dark:border-slate-700'
      ]"
    >
      {{ cat }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  categories: Array,
  selected: String
})

defineEmits(['change'])
</script>