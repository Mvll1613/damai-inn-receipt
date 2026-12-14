import { onBeforeUnmount, ref } from 'vue'

// Keep in sync with $compact-layout-max-width in styles/layout.scss
const COMPACT_LAYOUT_QUERY = '(max-width: 1023px)'

export const useCompactLayout = () => {
  const mediaQuery = window.matchMedia(COMPACT_LAYOUT_QUERY)
  const isCompactLayout = ref(mediaQuery.matches)

  const updateLayout = event => {
    isCompactLayout.value = event.matches
  }

  mediaQuery.addEventListener('change', updateLayout)
  onBeforeUnmount(() => mediaQuery.removeEventListener('change', updateLayout))

  return isCompactLayout
}
