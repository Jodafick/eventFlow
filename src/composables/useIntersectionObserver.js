import { ref, onMounted, onUnmounted } from 'vue'

export function useIntersectionObserver(options = {}) {
  const target = ref(null)
  const isVisible = ref(false)
  let observer = null
  let fallbackTimer = null

  function cleanup() {
    if (observer) { observer.disconnect(); observer = null }
    if (fallbackTimer) { clearTimeout(fallbackTimer); fallbackTimer = null }
  }

  onMounted(() => {
    // Fallback: if observer never fires within 800ms, show content anyway
    fallbackTimer = setTimeout(() => {
      if (!isVisible.value) isVisible.value = true
    }, 800)

    // Try to set up observer after a micro-delay to let template refs bind
    requestAnimationFrame(() => {
      const el = target.value
      if (!el) {
        // No element — just show immediately
        isVisible.value = true
        return
      }

      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          isVisible.value = true
          if (options.once !== false) cleanup()
        } else if (options.once === false) {
          isVisible.value = false
        }
      }, {
        threshold: options.threshold ?? 0.05,
        rootMargin: options.rootMargin ?? '100px',
      })

      observer.observe(el)
    })
  })

  onUnmounted(cleanup)

  return { target, isVisible }
}
