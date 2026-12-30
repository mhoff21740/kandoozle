import { defineConfig } from 'vitest/config'

// The site will live at https://<account>.github.io/nofeardiy/, so every
// file address must start with /nofeardiy/. If the app is renamed, change
// this together with the GitHub repository name.
export default defineConfig({
  base: '/nofeardiy-app/',
  test: { css: true }, // lets theme.test.ts read the real stylesheet
})
