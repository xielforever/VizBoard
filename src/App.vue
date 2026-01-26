<script setup lang="ts">
import { NConfigProvider, NGlobalStyle, zhCN, dateZhCN, darkTheme } from 'naive-ui'
import { useThemeStore } from '@/stores/theme'
import { computed, onMounted } from 'vue'

const themeStore = useThemeStore()

onMounted(() => {
    themeStore.initTheme()
})

const theme = computed(() => themeStore.darkMode ? darkTheme : null)
</script>

<template>
  <n-config-provider :locale="zhCN" :date-locale="dateZhCN" :theme="theme">
    <n-global-style />
    <router-view />
  </n-config-provider>
</template>
