<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useRoute, withBase } from 'vitepress'
import { computed } from 'vue'
const { Layout } = DefaultTheme
const route = useRoute()
// Link mở trang đầy đủ ở tab mới (thoát chế độ nhúng)
const linkDayDu = computed(() => {
  const p = route.path
  return (typeof window !== 'undefined' ? window.location.origin : '') + p + '?nhung=0'
})
</script>

<template>
  <Layout>
    <template #nav-bar-content-after>
      <a class="nut-day-du" :href="linkDayDu" target="_blank" rel="noopener" title="Mở hướng dẫn đầy đủ ở tab mới">
        Mở đầy đủ ↗
      </a>
    </template>
  </Layout>
</template>
