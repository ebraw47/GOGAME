import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import FaqList from '@/components/FaqList';
import ScreenshotGallery from '@/components/ScreenshotGallery';
import {
  APP_OS,
  APP_SIZE,
  APP_VERSION,
  BRAND_NAME,
  HOME_LOGO_PATH,
  LOGO_PATH,
  SITE_DOMAIN,
  SITE_URL,
} from '@/lib/constants';

export const metadata: Metadata = {
  title: {
    absolute: 'GoGame Pakistan Free Download Official APK 2026',
  },
  description:
    'Download GoGame APK for Pakistan. Slots, cards, crash & sports, 7-day check-in rewards, JazzCash & EasyPaisa deposits and withdrawals. Official guide on gogame-pk.pk.',
  keywords: [
    'GoGame',
    'GoGame APK',
    'GoGame download',
    'Go Game Pakistan',
    'GoGame JazzCash',
    'GoGame EasyPaisa',
    'GoGame login',
    'GoGame bonus',
    'gogame-pk.pk',
    'GoGame 2026',
  ],
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: 'GoGame Pakistan Free Download Official APK 2026',
    description:
      "Pakistan's GoGame gaming APK — slots, cards, VIP & check-in rewards, JazzCash & EasyPaisa.",
    url: SITE_URL,
    siteName: BRAND_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/feature/og-image.webp`,
        width: 512,
        height: 512,
        alt: 'GoGame - Official Gaming APK Pakistan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GoGame Pakistan Free Download Official APK 2026',
    description: 'Download GoGame APK — casino games, check-in rewards, JazzCash & EasyPaisa.',
    images: [`${SITE_URL}/feature/og-image.webp`],
  },
};

const appInfo = [
  { label: 'App Name', value: 'GoGame' },
  { label: 'Category', value: 'Slots, Cards, Crash, Sports' },
  { label: 'Size', value: APP_SIZE },
  { label: 'Latest Version', value: APP_VERSION },
  { label: 'Required OS', value: APP_OS },
  { label: 'Update', value: '2026' },
  { label: 'Language', value: 'English, Urdu' },
  { label: 'Payments', value: 'JazzCash, EasyPaisa, Bank' },
  { label: 'Price', value: 'Free' },
];

const screenshots = [
  { src: '/gogame-lobby-v2.webp', alt: 'GoGame home lobby with games', title: 'Lobby' },
  { src: '/gogame-deposit.webp', alt: 'GoGame deposit JazzCash EasyPaisa', title: 'Deposit' },
  { src: '/gogame-support.webp', alt: 'GoGame message center support', title: 'Support' },
  { src: '/gogame-vip.webp', alt: 'GoGame VIP and help centre', title: 'VIP & Help' },
  { src: '/gogame-bonus-v2.webp', alt: 'GoGame lobby promotions', title: 'Promos' },
];

const features = [
  {
    title: 'One Lobby for Hot Games',
    text: 'Open Hot, Mini Games, Slots, Poker, and sports-style markets from a single Android lobby built for quick sessions on mid-range phones.',
  },
  {
    title: 'JazzCash, EasyPaisa & Bank',
    text: 'Fund and cash out with wallets Pakistani players already use. Confirm the on-screen number, save your TID, and never share your PIN.',
  },
  {
    title: '7-Day Check-in & First Deposit',
    text: 'Login streaks and first-deposit boosts appear when offers are active — read wagering rules before you treat bonus funds as cash.',
  },
  {
    title: 'VIP, Promo & Invite Tools',
    text: 'Climb VIP tasks, open Promo for campaigns, and use Invite to share your referral link when friends register and stay active.',
  },
  {
    title: '24/7 Message Center',
    text: 'Use in-app Support, News, and Help Centre for deposit or cashout questions — prefer official chat over random WhatsApp numbers.',
  },
  {
    title: 'Lightweight Android Install',
    text: `Compact APK (${APP_SIZE}) for ${APP_OS}. Download only from ${SITE_DOMAIN} to avoid fake copies.`,
  },
];

const faqs = [
  {
    q: 'Is GoGame free to download?',
    a: `Yes. The APK is free from ${SITE_DOMAIN}. Always use the official download button so you avoid modified or fake copies.`,
  },
  {
    q: 'How do I deposit money on GoGame?',
    a: 'Open Deposit, choose JazzCash or EasyPaisa, select the amount, complete payment, then submit the correct TID when asked. See our deposit guide for EasyPaisa steps.',
  },
  {
    q: 'Recharge successful but money not credited?',
    a: '1) Log in and check transaction records to confirm the recharge shows as successful. 2) Wait at least 15 minutes, then refresh your balance. 3) If it is still missing, contact customer service with the transaction ID, time, amount, and proof (SMS, receipt, or bank screenshot).',
  },
  {
    q: 'How to withdraw cash?',
    a: "Open Cashout / Withdraw, enter the correct receiving account details (JazzCash, EasyPaisa, or bank in your own name), and submit. Never pay a private “release fee.”",
  },
  {
    q: 'What is the requirement to reload and cash out?',
    a: 'After you reload (deposit), you need to generate valid bets in the games. A cashout can only be completed after the review for that order is passed.',
  },
  {
    q: 'How is Performance calculated?',
    a: 'Performance refers to a player’s valid bets in the game. For example, if you referred 1 player and they have 1000 valid bets, that contributes 1000 Performance to you.',
  },
  {
    q: 'Where can I check my Performance level?',
    a: "Go to Referral and open Performance to check your Performance level. You can also open My Commission to see collectable commissions and settlement history.",
  },
  {
    q: 'Where can I share the referral code?',
    a: "Tap Referral in the lobby. Your exclusive QR code and referral link are at the bottom — save the image and share it.",
  },
  {
    q: 'How to become an agent?',
    a: 'Scan the QR code or open the referral link in a browser. Download the game and register, then use your exclusive QR code or referral link to invite others.',
  },
  {
    q: 'Is GoGame available on iPhone or PC?',
    a: 'Primary install is Android APK. Some players open the mobile web lobby in a browser; on PC use an Android emulator — see our PC guide.',
  },
  {
    q: 'Is GoGame safe and legal in Pakistan?',
    a: 'Download only from trusted sources, never share OTP/PIN, and play 18+. Online gaming rules in Pakistan can be complex — treat play as entertainment and check current local guidance.',
  },
];

export default function HomePage() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: BRAND_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}${LOGO_PATH}`,
        description:
          'GoGame official Pakistan APK guide — slots, cards, check-in rewards, JazzCash & EasyPaisa.',
        areaServed: { '@type': 'Country', name: 'Pakistan', alternateName: 'PK' },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          url: `${SITE_URL}/contact-us`,
          areaServed: 'PK',
          availableLanguage: ['English', 'Urdu'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BRAND_NAME,
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: ['en', 'ur'],
      },
      {
        '@type': 'SoftwareApplication',
        name: BRAND_NAME,
        operatingSystem: APP_OS,
        applicationCategory: 'GameApplication',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'PKR' },
        downloadUrl: `${SITE_URL}/download-gogame`,
        softwareVersion: APP_VERSION,
        fileSize: APP_SIZE,
        image: `${SITE_URL}${LOGO_PATH}`,
        author: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      {/* Hero — brand first */}
      <section className="relative py-10 md:py-16 px-4 overflow-visible">
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 70% 20%, rgba(168,230,58,0.16), transparent 55%), radial-gradient(ellipse at 10% 80%, rgba(34,120,50,0.14), transparent 50%)',
          }}
        />
        <div className="container mx-auto relative">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <div className="flex-1 text-center lg:text-left">
              <h1 className="mb-4 flex justify-center lg:justify-start">
                <Image
                  src={HOME_LOGO_PATH}
                  alt="GoGame"
                  width={520}
                  height={195}
                  className="h-16 sm:h-20 md:h-24 lg:h-28 w-auto"
                  priority
                  unoptimized
                />
              </h1>
              <p className="text-xl md:text-2xl font-semibold mb-6 text-accent">
                Pakistan&apos;s Real-Money Gaming APK 2026
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
                Slots, cards, crash titles, and sports markets with JazzCash &amp; EasyPaisa wallets —
                download the official GoGame APK only from the button below.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center lg:items-start justify-center lg:justify-start mb-8">
                <DownloadButton size="lg" label="DOWNLOAD GOGAME" />
              </div>
              <div className="grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
                {[
                  { n: APP_SIZE, l: 'App Size' },
                  { n: APP_OS, l: 'Android' },
                  { n: '18+', l: 'Players Only' },
                ].map((s) => (
                  <div key={s.l} className="text-center lg:text-left">
                    <div className="text-2xl font-bold text-accent">{s.n}</div>
                    <div className="text-sm text-gray-400">{s.l}</div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500 mt-4">*Available for Android devices</p>
            </div>
            <div className="flex-shrink-0">
              <div className="relative w-[260px] h-[460px] md:w-[300px] md:h-[520px] rounded-2xl overflow-hidden border border-gray-800 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
                <Image
                  src="/gogame-lobby-v2.webp"
                  alt="GoGame lobby — official APK preview on gogame-pk.pk"
                  fill
                  className="object-cover object-top"
                  priority
                  fetchPriority="high"
                  sizes="300px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* App info */}
      <section className="py-10 px-4 bg-secondary/40">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-6">
            GoGame Download Info
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-800">
            <table className="w-full text-left">
              <tbody>
                {appInfo.map((row, i) => (
                  <tr key={row.label} className={i % 2 === 0 ? 'bg-primary' : 'bg-secondary'}>
                    <th className="py-3 px-4 md:px-6 text-accent font-semibold w-1/3">{row.label}</th>
                    <td className="py-3 px-4 md:px-6 text-white">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-center mt-6">
            <DownloadButton label="DOWNLOAD GOGAME APK" />
          </div>
        </div>
      </section>

      {/* Overview — thorough homepage content */}
      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">What is GoGame?</h2>
          <div className="space-y-4 text-lg text-gray-300 leading-relaxed">
            <p>
              <Link href="/" className="text-accent hover:underline font-semibold">
                GoGame
              </Link>{' '}
              (also searched as Go Game) is a Pakistan-focused real-money gaming APK that puts slots,
              poker-style cards, crash games, mini titles, and sports markets into one mobile lobby.
              Players register with a +92 phone number, verify with OTP, then manage balance in PKR.
            </p>
            <p>
              Unlike thin competitor pages that only say “earn real cash,” this guide explains the
              flows Pakistani searchers actually ask for: how to install the APK, complete GoGame
              login, deposit via JazzCash or EasyPaisa (including QR + TID), withdraw to a wallet in
              your own name, and claim check-in or first-deposit offers without treating bonuses as
              guaranteed income.
            </p>
            <p>
              {SITE_DOMAIN} is the official informational hub for safe download, registration,
              deposits, withdrawals, and reward terms — with responsible play for adults 18+ only.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Why Players Search GoGame in Pakistan
          </h2>
          <ul className="space-y-3 text-lg text-gray-300">
            {[
              'Local payments: JazzCash, EasyPaisa, and bank channels for deposits and withdrawals in PKR.',
              'Game mix: Aviator-style crash, JILI slots, cards, and sports tiles in one lobby.',
              'Reward stack: 7-day check-in streaks, first-deposit boosts, VIP tasks, and invite campaigns.',
              'Mobile-first APK sized for mid-range Android phones on 3G/4G or Wi‑Fi.',
              'Account tools: wallet, Promo tab, Message Center, and receiving-account binding.',
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">How to Start with GoGame</h2>
          <ol className="space-y-4">
            {[
              `Open ${SITE_DOMAIN} and tap Download for the official APK / register link.`,
              'Allow install from that source if Android asks, open the APK, and finish setup.',
              'Launch GoGame and register with your mobile number (OTP) or log in with password.',
              'Open Promo / Activity to claim check-in, first-deposit, or invite rewards shown.',
              'Optional: deposit via JazzCash or EasyPaisa (enter TID when the QR flow asks), then pick a game.',
              'Play responsibly (18+) and withdraw only when turnover and wallet rules are met.',
            ].map((step, i) => (
              <li key={step} className="flex gap-4 bg-secondary rounded-xl p-4 border border-gray-800">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-accent text-primary font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <span className="text-gray-300 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-8 text-center">
            <DownloadButton size="lg" label="DOWNLOAD GOGAME NOW" />
          </div>
        </div>
      </section>

      {/* Rewards — SERP/content gap vs thin competitor pages */}
      <section className="py-12 md:py-16 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
            GoGame Bonuses, Check-in & VIP
          </h2>
          <p className="text-gray-300 text-center max-w-2xl mx-auto mb-10">
            Top ranking pages mention “daily bonuses” vaguely. Here is what players actually look for
            inside GoGame Promo and wallet screens. Bonuses are not free cash; wagering and expiry
            rules apply.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: 'First Deposit Boost',
                text: 'Deposit presets often show bonus amounts when a first-top-up event is live.',
                img: '/gogame-deposit.webp',
                alt: 'GoGame deposit screen with first-top-up bonus amounts',
              },
              {
                title: '7-Day Check-in Streak',
                text: 'Login streaks and limited check-in pots appear on lobby banners when active.',
                img: '/gogame-lobby-v2.webp',
                alt: 'GoGame lobby banner showing check-in streak promotion',
              },
              {
                title: 'VIP Deposit Tasks',
                text: 'Climb VIP levels with deposit and play tasks shown in the VIP panel.',
                img: '/gogame-vip.webp',
                alt: 'GoGame VIP panel with deposit tasks',
              },
              {
                title: 'Promo Campaigns',
                text: 'Open the Promo tab for time-limited offers and reward feedback notices.',
                img: '/gogame-bonus-v2.webp',
                alt: 'GoGame promo and bonus campaigns screen',
              },
              {
                title: 'Invite Friends',
                text: 'Share your referral link and track invites — rewards need qualifying activity.',
                img: '/gogame-support.webp',
                alt: 'GoGame support and invite tools',
              },
              {
                title: 'Wallet Safety',
                text: 'Bind EasyPaisa, JazzCash, or bank in your own name before requesting cashouts.',
                img: '/gogame-withdraw.webp',
                alt: 'GoGame withdraw receiving accounts for JazzCash and EasyPaisa',
              },
            ].map((item) => (
              <article
                key={item.title}
                className="flex items-start gap-3 bg-primary rounded-xl border border-gray-800 p-3 md:p-4"
              >
                <div className="relative w-20 h-32 md:w-24 md:h-40 flex-shrink-0 rounded-lg overflow-hidden border border-gray-700">
                  <Image
                    src={item.img}
                    alt={item.alt}
                    fill
                    className="object-cover object-top"
                    sizes="96px"
                  />
                </div>
                <div className="min-w-0 flex-1 pt-1">
                  <h3 className="text-base md:text-lg font-bold text-accent mb-1.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="text-center mt-8">
            <Link
              href="/blog/gogame-welcome-bonus-guide"
              className="text-accent hover:underline font-semibold"
            >
              Full GoGame bonus & VIP guide →
            </Link>
          </p>
        </div>
      </section>

      {/* Payments — competitor gap: TID / QR detail */}
      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            JazzCash & EasyPaisa on GoGame
          </h2>
          <div className="space-y-4 text-lg text-gray-300 leading-relaxed">
            <p>
              Pakistani players search heavily for <strong className="text-white">GoGame JazzCash</strong>{' '}
              and <strong className="text-white">GoGame EasyPaisa</strong>. Online deposit channels
              often use QR or wallet transfer: you pay the amount shown, then paste the correct
              11-digit TID so the balance can credit.
            </p>
            <p>
              Before any transfer: confirm the recipient details shown in-app, save the transaction
              ID, never share your PIN or OTP, and ignore anyone who asks for an extra “tax” or
              “release” payment on WhatsApp.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <Link
              href="/deposit-money-in-gogame"
              className="bg-secondary rounded-xl p-6 border border-gray-800 hover:border-accent block"
            >
              <h3 className="text-xl font-bold text-accent mb-2">Deposit Guide</h3>
              <p className="text-gray-300 text-sm">
                Step-by-step JazzCash & EasyPaisa top-ups, QR/TID tips, and delayed-credit help.
              </p>
            </Link>
            <Link
              href="/withdraw-money-from-gogame"
              className="bg-secondary rounded-xl p-6 border border-gray-800 hover:border-accent block"
            >
              <h3 className="text-xl font-bold text-accent mb-2">Withdraw Guide</h3>
              <p className="text-gray-300 text-sm">
                Bind your wallet, meet turnover, and cash out safely without scam fees.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Screenshots */}
      <section className="py-12 md:py-16 bg-secondary/30 overflow-hidden">
        <div className="container mx-auto px-4 mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-3">
            GoGame App Screenshots
          </h2>
          <p className="text-gray-300 text-center max-w-2xl mx-auto mb-8">
            Browse lobby, deposit, promos, and support screens before you install. Register &amp; login
            screens are shown on the account guide.
          </p>
        </div>
        <ScreenshotGallery shots={screenshots} />
      </section>

      {/* Features */}
      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-10">
            Top Features of GoGame
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {features.map((f, i) => (
              <div key={f.title} className="bg-secondary rounded-xl p-6 border border-gray-800">
                <h3 className="text-xl font-bold text-accent mb-2">
                  {i + 1}. {f.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pros / cons */}
      <section className="py-12 md:py-16 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-10">
            GoGame Pros & Cons
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-primary rounded-xl p-6 border border-gray-800">
              <h3 className="text-xl font-bold text-accent mb-4">Pros</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>• Mobile lobby with slots, cards, crash, and sports-style tiles</li>
                <li>• JazzCash, EasyPaisa, and bank wallet flows for Pakistan</li>
                <li>• Check-in streaks, first-deposit, VIP, and invite campaigns</li>
                <li>• Lightweight APK and OTP phone registration</li>
                <li>• In-app Message Center for deposit and cashout questions</li>
              </ul>
            </div>
            <div className="bg-primary rounded-xl p-6 border border-gray-800">
              <h3 className="text-xl font-bold text-accent mb-4">Cons</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>• Real-money play always risks financial loss</li>
                <li>• Bonuses usually carry wagering and expiry rules</li>
                <li>• Features and payment options can change by version</li>
                <li>• Withdrawal speed depends on verification and rules</li>
                <li>• APKs from random sites may be fake or unsafe</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Stay Safe on GoGame</h2>
          <ul className="space-y-3 text-gray-300">
            {[
              `Download only via ${SITE_DOMAIN} — ignore random Telegram/WhatsApp APK links.`,
              'Never share password, OTP, or JazzCash / EasyPaisa PIN with anyone.',
              'Withdraw only to a wallet registered in your own name.',
              'Treat gaming as entertainment; set a budget and stop when it is gone.',
              'Adults 18+ only. If play stops being fun, take a break and seek help.',
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href="/blog/is-gogame-safe-legal-pakistan" className="text-accent hover:underline">
              Is GoGame safe & legal in Pakistan? →
            </Link>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 md:py-16 px-4 overflow-visible">
        <div className="container mx-auto max-w-3xl overflow-visible">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-10">
            Frequently Asked Questions
          </h2>
          <FaqList faqs={faqs} />
          <p className="text-center text-gray-500 text-sm mt-8">
            Need help? Visit{' '}
            <Link href="/contact-us" className="text-accent hover:underline">
              Contact Us
            </Link>{' '}
            or use the in-app Message Center.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-14 px-4 bg-secondary/40">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Play GoGame?</h2>
          <p className="text-gray-300 mb-8">
            Get the official APK from {SITE_DOMAIN} — play responsibly, 18+ only.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center">
            <DownloadButton size="lg" label="DOWNLOAD GOGAME APK" />
          </div>
        </div>
      </section>
    </>
  );
}
