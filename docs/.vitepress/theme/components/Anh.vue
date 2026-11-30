<script setup lang="ts">
// Ảnh chụp màn hình. Chưa có file ảnh → hiện khung chờ ảnh kèm mô tả.
import { ref } from 'vue'
import { withBase } from 'vitepress'
const props = defineProps<{ src: string; alt: string }>()
const loi = ref(false)
</script>

<template>
  <figure class="anh-hd">
    <img v-if="!loi" :src="withBase(props.src)" :alt="props.alt" loading="lazy" @error="loi = true" />
    <div v-else class="anh-cho">
      <span class="anh-cho__icon">📷</span>
      <span>Ảnh chờ chụp: {{ props.alt }}</span>
      <code>{{ props.src }}</code>
    </div>
    <figcaption>{{ props.alt }}</figcaption>
  </figure>
</template>
