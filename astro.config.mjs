import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import dropLeadingTitle from './src/lib/remark-drop-leading-title.mjs';
import terminalCodeBlocks from './src/lib/rehype-terminal.mjs';

export default defineConfig({
  site: 'https://utensils.io',
  // CI uploads ./out and GitHub Pages serves it.
  outDir: './out',
  // Emit articles.html and articles/<slug>.html so existing URLs keep
  // resolving without a trailing-slash redirect.
  trailingSlash: 'never',
  build: { format: 'file' },
  markdown: {
    // Token colors come from CSS variables mapped to the design tokens in
    // src/styles/site.css, so code reads correctly in both themes.
    shikiConfig: { theme: 'css-variables' },
    // Astro 7 defaults to the Sätteri processor; the two plugins below are
    // remark/rehype plugins, so render markdown with unified instead.
    processor: unified({
      remarkPlugins: [dropLeadingTitle],
      rehypePlugins: [terminalCodeBlocks],
    }),
  },
});
