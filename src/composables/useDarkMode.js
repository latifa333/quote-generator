import { ref, onMounted, watch } from 'vue'

export function useDarkMode() {
  const isDark = ref(false)
  
  const updateDarkMode = (value) => {
    if (value) {
      document.documentElement.classList.add('dark')
      localStorage.theme = 'dark'
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.theme = 'light'
    }
  }
  
  const toggleDarkMode = () => {
    isDark.value = !isDark.value
    updateDarkMode(isDark.value)
  }
  
  onMounted(() => {
    const isDarkMode = localStorage.theme === 'dark' || 
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
    
    isDark.value = isDarkMode
    updateDarkMode(isDarkMode)
  })
  
  watch(isDark, (newVal) => {
    updateDarkMode(newVal)
  })
  
  return { isDark, toggleDarkMode }
}