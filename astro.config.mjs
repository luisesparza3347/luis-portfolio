// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  // Absolute base for canonical, og:url and og:image (fork 54). The free Vercel
  // URL for now; swap in the custom domain when it is connected.
  site: 'https://luis-portfolio3347.vercel.app',

  // URLs have no trailing slash (fork 55): /projects, not /projects/. vercel.json
  // redirects the slashed form; this makes dev behave the same way.
  trailingSlash: 'never',

  // Case study and deck bodies are MDX so they can use the small block components.
  integrations: [mdx()],

  // Self-hosted, hinted files from src/assets/fonts/ (sources, versions and
  // licenses in SOURCES.md there). Hinted builds render on Windows the way the
  // mockups do. Weights match the mockups' css2 URL: 400 and 500 only, so the
  // variable files are declared as "400 500" and any other weight is matched
  // the same way it was with two static faces.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Newsreader',
      cssVariable: '--font-serif',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [{ src: ['./src/assets/fonts/newsreader-opsz-wght-latin.woff2'], weight: '400 500', style: 'normal' }],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'IBM Plex Sans',
      cssVariable: '--font-sans',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [{ src: ['./src/assets/fonts/ibm-plex-sans-var-roman-latin1.woff2'], weight: '400 500', style: 'normal' }],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'IBM Plex Mono',
      cssVariable: '--font-mono',
      fallbacks: ['monospace'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/ibm-plex-mono-regular-latin1.woff2'], weight: 400, style: 'normal' },
          { src: ['./src/assets/fonts/ibm-plex-mono-medium-latin1.woff2'], weight: 500, style: 'normal' },
        ],
      },
    },
  ],
});
