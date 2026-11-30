<script setup lang="ts">
// Hộp "Mở màn hình": đường menu trong phần mềm, lấy từ frontmatter "menu"
import { useData } from 'vitepress'
import { computed } from 'vue'
const { frontmatter } = useData()
const ds = computed<string[]>(() => {
  const m = frontmatter.value.menu
  return Array.isArray(m) ? m : m ? [m] : []
})
const banPro = computed(() => frontmatter.value.pro === true)
const lienThong = computed(() => frontmatter.value.dqg === true)
</script>

<template>
  <div v-if="ds.length" class="mo-menu">
    <div class="mo-menu__nhan">Mở màn hình</div>
    <ul>
      <li v-for="m in ds" :key="m"><span v-for="(p, i) in m.split('→')" :key="i"><b>{{ p.trim() }}</b><span v-if="i < m.split('→').length - 1" class="mo-menu__mui"> › </span></span></li>
    </ul>
    <div class="mo-menu__the">
      <span v-if="banPro" class="the the--pro">Bản PRO</span>
      <span v-if="lienThong" class="the the--dqg">Tài khoản liên thông DQG</span>
    </div>
  </div>
</template>
