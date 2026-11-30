import { defineConfig, createContentLoader } from 'vitepress'
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { sidebar } from './sidebar'
import { buildHelpMap } from './helpmap'
import { buildHoiDap } from './hoidap'


export default defineConfig({
  lang: 'vi-VN',
  title: 'Hướng dẫn TL GPP',
  description: 'Hướng dẫn sử dụng phần mềm quản lý nhà thuốc TL GPP',
  cleanUrls: false, // IIS: giữ đuôi .html cho chắc chắn
  lastUpdated: true,
  head: [
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    ['meta', { name: 'theme-color', content: '#2f63ed' }]
  ],
  themeConfig: {
    nav: [
      { text: 'Bắt đầu', link: '/bat-dau/gioi-thieu' },
      { text: 'Câu hỏi thường gặp', link: '/hoi-dap/' },
      { text: 'Trợ lý The Light', link: '/chat.html' } // mở khung chat nổi (Layout.vue), không sang trang
    ],
    sidebar,
    outline: { level: [2, 3], label: 'Trong trang này' },
    docFooter: { prev: 'Trang trước', next: 'Trang sau' },
    lastUpdated: { text: 'Cập nhật' },
    darkModeSwitchLabel: 'Giao diện',
    lightModeSwitchTitle: 'Chuyển sang nền sáng',
    darkModeSwitchTitle: 'Chuyển sang nền tối',
    sidebarMenuLabel: 'Mục lục',
    returnToTopLabel: 'Lên đầu trang',
    langMenuLabel: 'Ngôn ngữ',
    notFound: {
      title: 'KHÔNG TÌM THẤY TRANG',
      quote: 'Trang này không có hoặc đã đổi địa chỉ.',
      linkLabel: 'Về trang chủ',
      linkText: 'Về trang chủ'
    },
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            processTerm: (term: string) => {
              const t = term
                .normalize('NFD')
                .replace(/[̀-ͯ]/g, '')
                .replace(/đ/g, 'd')
                .replace(/Đ/g, 'D')
                .toLowerCase()
              return t.length > 0 ? t : null
            }
          },
          searchOptions: { fuzzy: 0.2, prefix: true, boost: { title: 4, text: 2, titles: 1 } }
        },
        translations: {
          button: { buttonText: 'Tìm hướng dẫn', buttonAriaLabel: 'Tìm hướng dẫn' },
          modal: {
            displayDetails: 'Hiện chi tiết',
            resetButtonTitle: 'Xóa từ khóa',
            backButtonTitle: 'Đóng',
            noResultsText: 'Không tìm thấy kết quả cho',
            footer: {
              selectText: 'chọn',
              navigateText: 'di chuyển',
              closeText: 'đóng'
            }
          }
        }
      }
    }
  },
  // Sau khi build: ghi help-map.json (route phần mềm → trang hướng dẫn) để phần mềm dùng nếu cần
  async buildEnd(siteConfig) {
    const pages = await createContentLoader('**/*.md').load()
    const map = buildHelpMap(pages)
    writeFileSync(resolve(siteConfig.outDir, 'help-map.json'), JSON.stringify(map, null, 2), 'utf8')
    // Dữ liệu chatbox (cũng dùng được cho bản chatbox AI sau này)
    const pagesSrc = await createContentLoader('**/*.md', { includeSrc: true }).load()
    const hoiDap = buildHoiDap(pagesSrc as any)
    writeFileSync(resolve(siteConfig.outDir, 'hoi-dap.json'), JSON.stringify(hoiDap, null, 1), 'utf8')
  }
})

