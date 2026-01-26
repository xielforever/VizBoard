import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useThemeStore = defineStore('theme', () => {
    const darkMode = ref(false)
    const primaryColor = ref('#18a058')

    const toggleDarkMode = () => {
        darkMode.value = !darkMode.value
    }

    const setDarkMode = (val: boolean) => {
        darkMode.value = val
    }

    // Persist and apply side effects
    watch(darkMode, (val) => {
        if (val) {
            document.documentElement.classList.add('dark')
            localStorage.setItem('theme', 'dark')
        } else {
            document.documentElement.classList.remove('dark')
            localStorage.setItem('theme', 'light')
        }
    }, { immediate: true })

    const initTheme = () => {
        const saved = localStorage.getItem('theme')
        if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            darkMode.value = true
        }
    }

    return {
        darkMode,
        primaryColor,
        toggleDarkMode,
        setDarkMode,
        initTheme
    }
})
