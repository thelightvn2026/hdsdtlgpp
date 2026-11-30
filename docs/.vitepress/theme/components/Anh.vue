<script setup lang="ts">
// Ảnh chụp màn hình. Chưa có file ảnh → hiện khung chờ ảnh kèm mô tả.
// Bấm vào ảnh → phóng to cỡ gốc (bấm lần nữa, nút ✕ hoặc Esc để đóng).
import { onBeforeUnmount, ref, watch } from 'vue'
import { withBase } from 'vitepress'
const props = defineProps<{ src: string; alt: string }>()
const loi = ref(false)
const to = ref(false)

function phim(e: KeyboardEvent) {
  if (e.key === 'Escape') to.value = false
}
watch(to, (v) => {
  if (typeof document === 'undefined') return
  document.documentElement.classList.toggle('anh-dang-phong', v)
  if (v) document.addEventListener('keydown', phim)
  else document.removeEventListener('keydown', phim)
})
onBeforeUnmount(() => {
  if (to.value) {
    document.removeEventListener('keydown', phim)
    document.documentElement.classList.remove('anh-dang-phong')
  }
})
</script>

<template>
  <figure class="anh-hd">
    <img
      v-if="!loi"
      :src="withBase(props.src)"
      :alt="props.alt"
      loading="lazy"
      class="anh-hd__img"
      title="Bấm để phóng to"
      @click="to = true"
      @error="loi = true"
    />
    <div v-else class="anh-cho">
      <span class="anh-cho__icon">📷</span>
      <span>Ảnh chờ chụp: {{ props.alt }}</span>
      <code>{{ props.src }}</code>
    </div>
    <figcaption>{{ props.alt }}<span v-if="!loi" class="anh-hd__goi-y"> · bấm ảnh để phóng to</span></figcaption>
    <Teleport to="body">
      <div v-if="to" class="anh-phong" role="dialog" :aria-label="props.alt" @click="to = false">
        <button class="anh-phong__dong" aria-label="Đóng" @click.stop="to = false">✕</button>
        <img :src="withBase(props.src)" :alt="props.alt" @click.stop="to = false" />
        <div class="anh-phong__chu">{{ props.alt }}</div>
      </div>
    </Teleport>
  </figure>
</template>
