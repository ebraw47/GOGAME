import { NextResponse } from 'next/server';

const baseUrl = 'https://gogame-pk.pk';

const blogSlugs = [
  'gogame-app-review-2026',
  'how-to-download-install-gogame-apk-pakistan',
  'create-gogame-account-and-login',
  'gogame-deposit-jazzcash-easypaisa-guide',
  'gogame-withdraw-money-guide',
  'gogame-welcome-bonus-guide',
  'is-gogame-safe-legal-pakistan',
  'how-to-use-gogame-app-pakistan-guide',
];

export async function GET() {
  type PageType = {
    url: string;
    lastMod: string;
    changeFreq: string;
    priority: number;
    images?: Array<{ loc: string; title: string; caption: string }>;
  };

  const now = new Date().toISOString();

  const mainPages: PageType[] = [
    {
      url: '/',
      lastMod: now,
      changeFreq: 'daily',
      priority: 1.0,
      images: [
        {
          loc: '/gogame-hero-logo.webp',
          title: 'GoGame Logo',
          caption: 'GoGame gaming APK for Pakistan',
        },
        {
          loc: '/gogame-lobby-v2.webp',
          title: 'GoGame Lobby',
          caption: 'GoGame game lobby screen',
        },
      ],
    },
    {
      url: '/download-gogame',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.9,
      images: [
        {
          loc: '/gogame-register.webp',
          title: 'GoGame Register',
          caption: 'Register screen in the GoGame Android app',
        },
        {
          loc: '/gogame-login.webp',
          title: 'GoGame Login',
          caption: 'Login screen in the GoGame Android app',
        },
      ],
    },
    {
      url: '/deposit-money-in-gogame',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.9,
      images: [
        {
          loc: '/gogame-deposit.webp',
          title: 'GoGame Deposit',
          caption: 'Deposit money in GoGame with JazzCash or EasyPaisa',
        },
        {
          loc: '/gogame-deposit-guide-1.webp',
          title: 'GoGame EasyPaisa Deposit Guide Step 1',
          caption: 'Copy the receiving account for a GoGame deposit',
        },
        {
          loc: '/gogame-deposit-guide-6.webp',
          title: 'GoGame EasyPaisa TID Receipt',
          caption: 'Copy the Transaction ID after EasyPaisa payment',
        },
        {
          loc: '/gogame-deposit-guide-final.webp',
          title: 'GoGame Deposit Submitted',
          caption: 'GoGame deposit order submitted successfully',
        },
      ],
    },
    {
      url: '/withdraw-money-from-gogame',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.9,
      images: [
        {
          loc: '/gogame-withdraw.webp',
          title: 'GoGame Withdraw',
          caption: 'Withdraw money from GoGame to JazzCash or EasyPaisa',
        },
      ],
    },
    {
      url: '/gogame-for-pc',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.9,
      images: [
        {
          loc: '/gogame-hero-logo.webp',
          title: 'GoGame for PC',
          caption: 'Play GoGame on PC using an Android emulator',
        },
      ],
    },
    {
      url: '/about-us',
      lastMod: now,
      changeFreq: 'monthly',
      priority: 0.7,
      images: [
        {
          loc: '/gogame-hero-logo.webp',
          title: 'About GoGame',
          caption: 'About the GoGame guide site',
        },
      ],
    },
    {
      url: '/blog',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.8,
      images: [
        {
          loc: '/feature/og-image.webp',
          title: 'GoGame Blog',
          caption: 'Guides and tutorials for GoGame',
        },
      ],
    },
    {
      url: '/contact-us',
      lastMod: now,
      changeFreq: 'monthly',
      priority: 0.7,
      images: [
        {
          loc: '/gogame-support.webp',
          title: 'GoGame Support',
          caption: 'Contact GoGame support',
        },
      ],
    },
    { url: '/privacy', lastMod: now, changeFreq: 'yearly', priority: 0.6 },
    { url: '/disclaimer', lastMod: now, changeFreq: 'yearly', priority: 0.6 },
  ];

  const blogPosts: PageType[] = blogSlugs.map((slug) => ({
    url: `/blog/${slug}`,
    lastMod: now,
    changeFreq: 'monthly',
    priority: 0.8,
  }));

  const allPages = [...mainPages, ...blogPosts];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  ${allPages
    .map(
      (page) => `
  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${page.lastMod}</lastmod>
    <changefreq>${page.changeFreq}</changefreq>
    <priority>${page.priority}</priority>
    <mobile:mobile/>
    ${
      page.images
        ?.map(
          (img) => `
    <image:image>
      <image:loc>${baseUrl}${img.loc}</image:loc>
      <image:title>${img.title}</image:title>
      <image:caption>${img.caption}</image:caption>
    </image:image>`
        )
        .join('') || ''
    }
  </url>`
    )
    .join('')}
</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
