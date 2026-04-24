import { ref, onMounted } from 'vue'

const isDark = ref(true)

function applyTheme() {
  document.documentElement.setAttribute('data-theme', isDark.value ? 'dark' : 'light')
}

function toggleTheme() {
  isDark.value = !isDark.value
  localStorage.setItem('eventflow-theme', isDark.value ? 'dark' : 'light')
  applyTheme()
}

export function useTheme() {
  onMounted(() => {
    const saved = localStorage.getItem('eventflow-theme')
    if (saved) isDark.value = saved === 'dark'
    applyTheme()
  })

  return { isDark, toggleTheme }
}
