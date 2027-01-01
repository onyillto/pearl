import { ref } from 'vue'

// index.html applies a saved choice before the page is drawn. Dark is the default.
export const theme = ref('dark')

/** Call once the page is running. The HTML is written in advance, so it cannot know the choice. */
export const readTheme = () => (theme.value = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

export function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
  document.documentElement.dataset.theme = theme.value
  try {
    localStorage.setItem('theme', theme.value)
  } catch {
    // Storage can be blocked. The choice then lasts until the page is reloaded.
  }
}
