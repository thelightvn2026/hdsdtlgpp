import { createContentLoader } from 'vitepress'
import { buildHelpMap } from './helpmap'

export default createContentLoader('**/*.md', {
  transform: (pages) => buildHelpMap(pages)
})
