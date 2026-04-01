import { ref } from 'vue'

export function useClipboard() {
  const copied = ref(false)
  
  const copyToClipboard = async (text) => {
    await navigator.clipboard.writeText(text)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2000)
  }
  
  return { copied, copyToClipboard }
}