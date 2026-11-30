import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'multi-page-routing',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url) {
            const urlPath = req.url.split('?')[0];
            if (urlPath === '/about') {
              req.url = '/about.html' + (req.url.includes('?') ? '?' + req.url.split('?')[1] : '');
            } else if (urlPath === '/contact') {
              req.url = '/contact.html' + (req.url.includes('?') ? '?' + req.url.split('?')[1] : '');
            } else if (urlPath === '/portfolio') {
              req.url = '/portfolio.html' + (req.url.includes('?') ? '?' + req.url.split('?')[1] : '');
            } else if (urlPath === '/services') {
              req.url = '/services.html' + (req.url.includes('?') ? '?' + req.url.split('?')[1] : '');
            } else if (urlPath === '/services/website-development' || urlPath === '/services/website-development/') {
              req.url = '/website-development.html' + (req.url.includes('?') ? '?' + req.url.split('?')[1] : '');
            } else if (urlPath === '/services/meta-ads' || urlPath === '/services/meta-ads/' || urlPath === '/meta-ads') {
              req.url = '/meta-ads.html' + (req.url.includes('?') ? '?' + req.url.split('?')[1] : '');
            } else if (urlPath === '/services/seo-services' || urlPath === '/services/seo-services/' || urlPath === '/seo-services') {
              req.url = '/seo-services.html' + (req.url.includes('?') ? '?' + req.url.split('?')[1] : '');
            } else if (urlPath === '/services/google-ads' || urlPath === '/services/google-ads/' || urlPath === '/google-ads') {
              req.url = '/google-ads.html' + (req.url.includes('?') ? '?' + req.url.split('?')[1] : '');
            } else if (urlPath === '/services/social-media-marketing' || urlPath === '/services/social-media-marketing/' || urlPath === '/social-media-marketing') {
              req.url = '/social-media-marketing.html' + (req.url.includes('?') ? '?' + req.url.split('?')[1] : '');
            }
          }
          next();
        });
      }
    }
  ],
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        about: path.resolve(__dirname, 'about.html'),
        contact: path.resolve(__dirname, 'contact.html'),
        portfolio: path.resolve(__dirname, 'portfolio.html'),
        services: path.resolve(__dirname, 'services.html'),
        websiteDevelopment: path.resolve(__dirname, 'website-development.html'),
        servicesWebsiteDevelopment: path.resolve(__dirname, 'services/website-development/index.html'),
        metaAds: path.resolve(__dirname, 'meta-ads.html'),
        servicesMetaAds: path.resolve(__dirname, 'services/meta-ads/index.html'),
        seoServices: path.resolve(__dirname, 'seo-services.html'),
        servicesSeoServices: path.resolve(__dirname, 'services/seo-services/index.html'),
        googleAds: path.resolve(__dirname, 'google-ads.html'),
        servicesGoogleAds: path.resolve(__dirname, 'services/google-ads/index.html'),
        socialMediaMarketing: path.resolve(__dirname, 'social-media-marketing.html'),
        servicesSocialMediaMarketing: path.resolve(__dirname, 'services/social-media-marketing/index.html')
      }
    }
  },
  server: {
    port: 3000,
    open: true,
    watch: {
      usePolling: true,
      ignored: ['**/dist/**', '**/perfomence.goadslive.in/**', '**/.git/**']
    }
  }
});
