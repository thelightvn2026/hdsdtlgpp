import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import Anh from './components/Anh.vue'
import MoMenu from './components/MoMenu.vue'
import HelpRedirect from './components/HelpRedirect.vue'
import ChatBox from './components/ChatBox.vue'
import VideoHD from './components/VideoHD.vue'
import './custom.css'

const KHOA_NHUNG = 'hdsd-nhung'

// Chế độ nhúng: ?nhung=1 (hoặc ?embed=1) → ẩn mục lục trái, chân trang; giữ trong cả phiên xem
export function capNhatCheDoNhung() {
  if (typeof window === 'undefined') return
  const q = new URLSearchParams(window.location.search)
  const v = q.get('nhung') ?? q.get('embed')
  if (v === '1') sessionStorage.setItem(KHOA_NHUNG, '1')
  if (v === '0') sessionStorage.removeItem(KHOA_NHUNG)
  const bat = sessionStorage.getItem(KHOA_NHUNG) === '1' || window.self !== window.top
  document.documentElement.classList.toggle('che-do-nhung', bat)
}

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app, router }) {
    app.component('Anh', Anh)
    app.component('MoMenu', MoMenu)
    app.component('HelpRedirect', HelpRedirect)
    app.component('ChatBox', ChatBox)
    app.component('VideoHD', VideoHD)
    if (typeof window !== 'undefined') {
      capNhatCheDoNhung()
      router.onAfterRouteChange = () => capNhatCheDoNhung()
    }
  }
} satisfies Theme
