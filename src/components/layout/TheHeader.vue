<script setup lang="ts">
import { useThemeStore } from '@/stores/theme'
import { Icon } from '@iconify/vue'
import { useFullscreen } from '@vueuse/core'

const themeStore = useThemeStore()
const { isFullscreen, toggle: toggleFullscreen } = useFullscreen()
</script>

<template>
  <header class="h-16 flex items-center justify-between px-6 bg-white dark:bg-[#18181c] border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
    <div class="flex items-center gap-3">
      <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">V</div>
      <h1 class="text-xl font-bold text-gray-800 dark:text-gray-100 italic tracking-wider">VIZBOARD <span class="text-primary text-sm font-normal not-italic ml-2">Real-time Analytics</span></h1>
    </div>

    <div class="flex items-center gap-4">
      <n-button quaternary circle @click="toggleFullscreen">
        <template #icon>
          <n-icon>
            <Icon :icon="isFullscreen ? 'mdi:fullscreen-exit' : 'mdi:fullscreen'" />
          </n-icon>
        </template>
      </n-button>
      
      <n-button quaternary circle @click="themeStore.toggleDarkMode">
        <template #icon>
          <n-icon>
            <Icon :icon="themeStore.darkMode ? 'mdi:weather-night' : 'mdi:weather-sunny'" />
          </n-icon>
        </template>
      </n-button>
      
      <n-avatar round size="small" src="https://07akioni.oss-cn-beijing.aliyuncs.com/07akioni.jpeg" />
    </div>
  </header>
</template>

<style scoped>
.bg-primary {
    background-color: var(--primary-color);
}
.text-primary {
    color: var(--primary-color);
}
</style>
