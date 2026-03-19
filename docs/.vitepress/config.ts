import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'App Docs',
  description: 'Privacy policies and terms for our apps',
  base: '/app-docs/',

  // No nav/sidebar needed — pages are accessed directly by URL
  themeConfig: {
    footer: {
      message: 'Contact: liushun0574@gmail.com',
    },
  },
})
