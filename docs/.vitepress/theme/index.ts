import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import StatBlock from './components/StatBlock.vue'
import ProjectGrid from './components/ProjectGrid.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('StatBlock', StatBlock)
    app.component('ProjectGrid', ProjectGrid)
  }
} satisfies Theme
