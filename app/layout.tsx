import type { Metadata } from "next";

import { SITE_NAME, siteUrl } from "@/lib/seo";

import { fontVariables } from "./fonts";

// PRD section 11 SEO: global static defaults (canonical base, title template).
// CMS-driven description and OG/Twitter defaults live in app/(site)/layout.tsx
// so /keystatic stays on static root metadata.
export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: { default: SITE_NAME, template: `%s — ${SITE_NAME}` },
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
};

const THEME_INIT_SCRIPT = `(function(){try{if(location.pathname.indexOf('/keystatic')===0)return;var k='desi-portfolio-theme';var s=localStorage.getItem(k);var t=s==='light'||s==='dark'?s:(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');if(t==='light'){document.documentElement.dataset.theme='light';document.documentElement.style.colorScheme='light';}var l=localStorage.getItem('desi-portfolio-locale');if(l==='id'){document.documentElement.lang='id';document.documentElement.dataset.locale='id';}}catch(e){}})();`;

// Root layout: document shell only. Site chrome and global styles live in
// app/(site)/layout.tsx so the Keystatic admin (/keystatic) is not styled by them.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
