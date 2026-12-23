import { defineConfig } from 'vitepress'

const keifuPages = 'https://taisukey.github.io/keifu'

export default defineConfig({
  base: '/keifu-guide/',
  srcExclude: ['README.md'],
  title: 'keifu',
  description: 'One grammar, small tools.',
  locales: {
    root: {
      label: 'English', lang: 'en',
      themeConfig: {
        nav: [
          { text: 'Guide', link: '/guide' },
          { text: 'Demo', link: `${keifuPages}/demo.html` },
          { text: 'studiotico.com', link: 'https://studiotico.com' }
        ],
        sidebar: [
          { text: 'keifu guide', items: [
            { text: 'Introduction', link: '/' },
            { text: 'Guide', link: '/guide' },
            { text: 'Demo', link: `${keifuPages}/demo.html` },
            { text: 'Editor', link: `${keifuPages}/edit.html` },
            { text: 'Playground', link: `${keifuPages}/playground.html` }
          ]}
        ]
      }
    },
    ja: {
      label: '日本語', lang: 'ja',
      themeConfig: {
        nav: [
          { text: 'ガイド', link: '/ja/guide' },
          { text: 'デモ', link: `${keifuPages}/demo.ja.html` },
          { text: 'studiotico.com', link: 'https://studiotico.com' }
        ],
        sidebar: [
          { text: 'keifu ガイド', items: [
            { text: 'はじめに', link: '/ja/' },
            { text: 'ガイド', link: '/ja/guide' },
            { text: 'デモ', link: `${keifuPages}/demo.ja.html` },
            { text: 'エディタ', link: `${keifuPages}/edit.ja.html` },
            { text: 'Playground', link: `${keifuPages}/playground.ja.html` }
          ]}
        ]
      }
    }
  },
  themeConfig: {
    logo: { light: '/mark.svg', dark: '/mark-dark.svg' },
    search: { provider: 'local' }
  }
})
