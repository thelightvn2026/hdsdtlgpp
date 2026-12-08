<script setup lang="ts">
// Video hướng dẫn trên YouTube. Hiện ảnh bìa trước, bấm mới tải trình phát (trang nhẹ, không tải YouTube khi chưa xem).
// Dùng trong trang: <VideoHD id="LrdCyEJW_Gw" tieu-de="Nhập tồn đầu kỳ" thoi-luong="1:27" />
// Chatbox đọc dòng này để gắn link "Xem video" vào câu trả lời của mục (xem hoidap.ts).
import { ref } from 'vue'
const props = defineProps<{ id: string; tieuDe: string; thoiLuong?: string }>()
const xem = ref(false)
</script>

<template>
  <figure class="video-hd">
    <div class="video-hd__khung">
      <iframe
        v-if="xem"
        :src="`https://www.youtube-nocookie.com/embed/${props.id}?autoplay=1&rel=0`"
        :title="props.tieuDe"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      />
      <button v-else type="button" class="video-hd__bia" :aria-label="'Phát video: ' + props.tieuDe" @click="xem = true">
        <img :src="`https://i.ytimg.com/vi/${props.id}/hqdefault.jpg`" :alt="props.tieuDe" loading="lazy" />
        <span class="video-hd__nut" aria-hidden="true">▶</span>
      </button>
    </div>
    <figcaption class="video-hd__chu">
      <span>🎬 Video: <b>{{ props.tieuDe }}</b><template v-if="props.thoiLuong"> · {{ props.thoiLuong }}</template></span>
      <a :href="`https://youtu.be/${props.id}`" target="_blank" rel="noopener">Xem trên YouTube ↗</a>
    </figcaption>
  </figure>
</template>

<style scoped>
.video-hd { margin: 16px 0 20px; max-width: 720px; }
.video-hd__khung { position: relative; aspect-ratio: 16 / 9; border-radius: 10px; overflow: hidden; background: #0f172a; border: 1px solid var(--vp-c-divider); }
.video-hd__khung iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
.video-hd__bia { position: absolute; inset: 0; width: 100%; height: 100%; padding: 0; border: 0; cursor: pointer; background: none; }
.video-hd__bia img { width: 100%; height: 100%; object-fit: cover; display: block; }
.video-hd__nut { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 68px; height: 48px; border-radius: 12px; background: rgba(220, 38, 38, 0.92); color: #fff; font-size: 22px; line-height: 48px; text-align: center; transition: transform 0.15s, background 0.15s; }
.video-hd__bia:hover .video-hd__nut, .video-hd__bia:focus-visible .video-hd__nut { background: #dc2626; transform: translate(-50%, -50%) scale(1.08); }
.video-hd__chu { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 12px; margin-top: 6px; font-size: 13px; color: var(--vp-c-text-2); }
</style>
