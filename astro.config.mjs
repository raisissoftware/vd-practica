// Force restart
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import starlight from '@astrojs/starlight';
import mdx from '@astrojs/mdx';
import vercel from '@astrojs/vercel'; // Adaptorul pentru server (SSR)

// https://astro.build/config
export default defineConfig({
  // În Astro v5+, definirea unui adaptor activează automat modul hibrid implicit.
  output: 'server'  ,// Paginile rămân statice, iar unde ai nevoie de server/bază de date adaugi: export const prerender = false;
  adapter: vercel(),

  site: 'https://vreaudigital.com',
  image: {
    domains: ['images.unsplash.com'],
  },
  prefetch: true,
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en', // Toate URL-urile fără prefix vor fi tratate ca locale implicit
        locales: {
          en: 'en',
          fr: 'fr',
        },
      },
    }),
    starlight({
      title: 'VreauDigializare',
      locales: {
        root: {
          label: 'English',
          lang: 'en',
        },
       
      },
      sidebar: [
        {
          label: 'Quick Start Guides',
          translations: {
            de: 'Schnellstartanleitungen',
            es: 'Guías de Inicio Rápido',
            fa: 'راهنمای شروع سریع',
            fr: 'Guides de Démarrage Rapide',
            ja: 'クイックスタートガイド',
            'zh-cn': '快速入门指南',
          },
          items: [{ autogenerate: { directory: 'guides' } }],
        },
        {
          label: 'Tools & Equipment',
          items: [
            { label: 'Tool Guides', link: 'tools/tool-guides/' },
            { label: 'Equipment Care', link: 'tools/equipment-care/' },
          ],
        },
        {
          label: 'Construction Services',
          items: [{ autogenerate: { directory: 'construction' } }],
        },
        {
          label: 'Advanced Topics',
          items: [{ autogenerate: { directory: 'advanced' } }],
        },
      ],
     
      disable404Route: true,
      customCss: ['./src/assets/styles/starlight.css'],
      favicon: '/favicon.ico',
      components: {
        SiteTitle: './src/components/ui/starlight/SiteTitle.astro',
        Head: './src/components/ui/starlight/Head.astro',
        MobileMenuFooter: './src/components/ui/starlight/MobileMenuFooter.astro',
        ThemeSelect: './src/components/ui/starlight/ThemeSelect.astro',
      },
      head: [
        {
          tag: 'meta',
          attrs: {
            property: 'og:image',
            content: 'https://vreaudigital.com/social.webp',
          },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'twitter:image',
            content: 'https://vreaudigital.com/social.webp',
          },
        },
      ],
    }),
    mdx(),
  ],
  
  vite: {
    plugins: [tailwindcss()],
  },
});