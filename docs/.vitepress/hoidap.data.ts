import { createContentLoader } from 'vitepress'
import { buildHoiDap } from './hoidap'

// Dữ liệu chatbox, sinh lúc build từ các trang hướng dẫn
export default createContentLoader('**/*.md', {
  includeSrc: true,
  transform: (pages) => buildHoiDap(pages as any)
})
