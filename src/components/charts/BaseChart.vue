<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import type { EChartsCoreOption } from 'echarts/core'
import { useChart } from '@/composables/useChart'

const props = defineProps<{
  option: EChartsCoreOption
  loading?: boolean
  renderer?: 'canvas' | 'svg'
}>()

const chartRef = ref<HTMLElement | null>(null)
const { chart, setOption } = useChart(chartRef, {
  renderer: props.renderer
})

watch(() => props.option, (newOption) => {
  setOption(newOption)
}, { deep: true })

watch(() => props.loading, (loading) => {
    if (loading) {
        chart.value?.showLoading({
            text: '',
            color: 'var(--primary-color)',
            textColor: '#fff',
            maskColor: 'rgba(0, 0, 0, 0.2)',
            zlevel: 0
        })
    } else {
        chart.value?.hideLoading()
    }
})

onMounted(() => {
  if (props.option) {
    setOption(props.option)
  }
})

defineExpose({
  chart
})
</script>

<template>
  <div ref="chartRef" class="w-full h-full min-h-[100px]" />
</template>
