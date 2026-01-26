import { onMounted, onUnmounted, ref, shallowRef, watch, type Ref } from 'vue'
import type { EChartsCoreOption, EChartsType } from 'echarts/core'
import echarts from '@/utils/echarts'
import { useThemeStore } from '@/stores/theme'
import { useDebounceFn, useResizeObserver } from '@vueuse/core'

export interface UseChartOptions {
    renderer?: 'canvas' | 'svg'
    autoResize?: boolean
    debounce?: number
}

export function useChart(
    el: Ref<HTMLElement | null>,
    options: UseChartOptions = {}
) {
    const { renderer = 'canvas', autoResize = true, debounce = 300 } = options
    const chart = shallowRef<EChartsType | null>(null)
    const themeStore = useThemeStore()

    const init = () => {
        if (!el.value) return

        chart.value = echarts.init(el.value, themeStore.darkMode ? 'dark' : undefined, {
            renderer
        })
    }

    const setOption = (option: EChartsCoreOption, notMerge = false) => {
        if (!chart.value) return

        // Performance optimization: Using requestAnimationFrame for updates
        requestAnimationFrame(() => {
            chart.value?.setOption(option, notMerge)
        })
    }

    const resize = useDebounceFn(() => {
        chart.value?.resize()
    }, debounce)

    // Auto resize when element size changes
    if (autoResize) {
        useResizeObserver(el, () => {
            resize()
        })
    }

    // Sync theme
    watch(() => themeStore.darkMode, (isDark) => {
        if (chart.value) {
            // Re-init chart with new theme (simplest way to sync ECharts theme)
            const option = chart.value.getOption()
            chart.value.dispose()
            chart.value = echarts.init(el.value!, isDark ? 'dark' : undefined, {
                renderer
            })
            chart.value.setOption(option)
        }
    })

    onMounted(() => {
        init()
    })

    onUnmounted(() => {
        chart.value?.dispose()
    })

    return {
        chart,
        setOption,
        resize
    }
}
