import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import './custom.css'
import Footer from './Footer.vue'
export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'layout-bottom': () => h(Footer)
    })
  }
}
