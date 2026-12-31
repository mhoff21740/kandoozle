import { defineConfig } from 'vitest/config'

// The site lives at https://<account>.github.io/kandoozle/, so every
// file address must start with /kandoozle/. If the app is renamed, change
// this together with the GitHub repository name.
export default defineConfig({
  base: '/kandoozle/',
  test: { css: true }, // lets theme.test.ts read the real stylesheet
})
