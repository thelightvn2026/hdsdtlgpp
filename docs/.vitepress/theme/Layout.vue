<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useRoute, useRouter } from 'vitepress'
import { computed, defineAsyncComponent, onBeforeUnmount, onMounted, ref } from 'vue'
const { Layout } = DefaultTheme
const route = useRoute()
// Link mở trang đầy đủ ở tab mới (thoát chế độ nhúng)
const linkDayDu = computed(() => {
  const p = route.path
  return (typeof window !== 'undefined' ? window.location.origin : '') + p + '?nhung=0'
})

// Trợ lý hỏi đáp: khung nổi góc dưới phải. Chỉ tải dữ liệu khi mở lần đầu.
const ChatBox = defineAsyncComponent(() => import('./components/ChatBox.vue'))
const moChat = ref(false)
const daMoChat = ref(false)
function batChat() {
  daMoChat.value = true
  moChat.value = !moChat.value
}
// Màn nhỏ: bấm link trong chatbox thì đóng khung để thấy trang
function sauKhiDi() {
  if (window.innerWidth < 640) moChat.value = false
}
// Nút "Trợ lý The Light" trên thanh menu (link /chat.html) → mở khung nổi thay vì sang trang khác.
// Router của VitePress bắt click link trước, nên chặn ở bước đổi trang.
const router = useRouter()
function chanTrangChat(to: string): boolean | void {
  if (!/\/chat\.html($|[?#])/.test(to)) return
  daMoChat.value = true
  moChat.value = true
  return false
}
function phimEsc(e: KeyboardEvent) {
  if (e.key === 'Escape' && moChat.value) moChat.value = false
}
onMounted(() => {
  const cu = router.onBeforeRouteChange
  router.onBeforeRouteChange = async (to) => {
    if (chanTrangChat(to) === false) return false
    return cu ? cu(to) : undefined
  }
  document.addEventListener('keydown', phimEsc)
})
onBeforeUnmount(() => {
  document.removeEventListener('keydown', phimEsc)
})
</script>

<template>
  <Layout>
    <template #nav-bar-content-after>
      <a class="nut-day-du" :href="linkDayDu" target="_blank" rel="noopener" title="Mở hướng dẫn đầy đủ ở tab mới">
        Mở đầy đủ ↗
      </a>
    </template>
    <template #layout-bottom>
      <div class="tro-ly-noi">
        <div v-if="daMoChat" v-show="moChat" class="tro-ly-noi__khung" role="dialog" aria-label="Trợ lý The Light">
          <ChatBox trong-site :trang="route.path" @dong="moChat = false" @di="sauKhiDi" />
        </div>
        <button
          class="tro-ly-noi__nut"
          :class="{ mo: moChat }"
          :title="moChat ? 'Đóng trợ lý' : 'Trợ lý The Light'"
          :aria-label="moChat ? 'Đóng trợ lý' : 'Trợ lý The Light'"
          @click="batChat"
        >
          <span v-if="moChat">✕</span>
          <span v-else>💬</span>
        </button>
      </div>
    </template>
  </Layout>
</template>
