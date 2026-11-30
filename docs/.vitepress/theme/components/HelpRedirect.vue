<script setup lang="ts">
// Trang /tro-giup?route=/declare/product[&muc=...] → chuyển tới đúng trang hướng dẫn
import { onMounted, ref } from 'vue'
import { useRouter, withBase } from 'vitepress'
import { data as helpMap } from '../../helpmap.data'
import { timTrang } from '../../helpmap'

const router = useRouter()
const trangThai = ref<'dang-tim' | 'khong-thay'>('dang-tim')
const routeHoi = ref('')

onMounted(() => {
  const q = new URLSearchParams(window.location.search)
  const route = q.get('route') || q.get('man') || ''
  const muc = q.get('muc') || ''
  routeHoi.value = route
  // muc có thể là mã hộp thoại (vd hop:thong-tin-don-vi) hoặc id mục trong trang
  let dich = muc && helpMap[muc.toLowerCase()] ? helpMap[muc.toLowerCase()] : timTrang(helpMap, route)
  if (dich && muc && !helpMap[muc.toLowerCase()] && !dich.includes('#')) dich += '#' + muc
  if (dich) {
    router.go(withBase(dich))
  } else {
    trangThai.value = 'khong-thay'
  }
})
</script>

<template>
  <div class="tro-giup">
    <p v-if="trangThai === 'dang-tim'">Đang mở hướng dẫn…</p>
    <template v-else>
      <p>Chưa có hướng dẫn riêng cho màn hình <code>{{ routeHoi || '(không rõ)' }}</code>.</p>
      <p>Bạn có thể bấm <b>Tìm hướng dẫn</b> ở trên, hoặc xem <a :href="withBase('/bat-dau/gioi-thieu.html')">mục lục hướng dẫn</a>.</p>
    </template>
  </div>
</template>
