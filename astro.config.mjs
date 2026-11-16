import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';

// 기본값은 GitHub Pages 커스텀 도메인(2026-11-16, 예전 주소 hgko1207.github.io/ai-cost-calc/는 GitHub가 이 주소로 넘긴다).
// 다른 호스팅으로 옮기면 SITE_URL, BASE_PATH 환경 변수로 바꾼다.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://calc.hgko.dev',
  base: process.env.BASE_PATH ?? '/',
  // React 문법 그대로 쓰되 런타임은 가벼운 Preact (preact/compat)
  integrations: [preact({ compat: true }), sitemap()],
});
