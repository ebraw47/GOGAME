import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import BlogPostSchema from '@/components/BlogPostSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import DownloadButton from '@/components/DownloadButton';

const SLUG = 'how-to-use-khelo786-app-pakistan-guide';
const TITLE = 'How to Use Khelo786 App in Pakistan: Beginner Guide';
const DESCRIPTION =
  'Complete beginner flow: download Khelo786, register, deposit with JazzCash/EasyPaisa, play safely, withdraw, and use bonuses in Pakistan.';
const CANONICAL = `https://khelo786apk.com.pk/blog/${SLUG}`;
const HERO = 'https://khelo786apk.com.pk/khelo786-game-register.webp';

export const metadata: Metadata = {
  title: `${TITLE} (2026)`,
  description: DESCRIPTION,
  keywords: ['how to use Khelo786', 'Khelo786 beginner guide', 'Khelo786 tutorial Pakistan', 'Khelo786 step by step'],
  alternates: { canonical: CANONICAL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: CANONICAL, siteName: 'Khelo786', type: 'article', images: [{ url: HERO, alt: TITLE }] },
};

export default function Page() {
  return (
    <>
      <BlogPostSchema title={TITLE} description={DESCRIPTION} slug={SLUG} datePublished="2026-11-22" image={HERO} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://khelo786apk.com.pk' },
          { name: 'Blog', url: 'https://khelo786apk.com.pk/blog' },
          { name: TITLE, url: CANONICAL },
        ]}
      />
      <article className="container mx-auto px-4 py-12 max-w-4xl">
        <nav className="text-sm text-gray-400 mb-8">
          <Link href="/" className="hover:text-accent">Home</Link> / <Link href="/blog" className="hover:text-accent">Blog</Link> / <span className="text-gray-300">{TITLE}</span>
        </nav>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{TITLE}</h1>
        <p className="text-gray-400 mb-8">November 22, 2026 · 15 min read</p>

        <div className="relative w-full h-72 rounded-xl overflow-hidden border border-gray-700 mb-10">
          <Image src="/khelo786-game-register.webp" alt="Khelo786 beginner register guide Pakistan" fill className="object-cover object-top" priority sizes="896px" />
        </div>

        <p className="text-lg text-gray-300 leading-relaxed mb-8">
          This is the &quot;start here&quot; article for Pakistani beginners. We connect every step—APK, account, payments, lobby,
          promos, cash-out—so you do not hunt across ten tabs. Spend fifteen minutes reading, then do a{' '}
          <strong className="text-white">small test deposit and withdrawal</strong> before serious play.
        </p>

        <div className="flex justify-center my-10">
          <DownloadButton size="lg" label="START: DOWNLOAD APK" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Phase 1 — Get the App on Your Phone</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Visit <Link href="/download-khelo786" className="text-accent hover:underline">Download Khelo786</Link> or use the button above.
          Follow the detailed <Link href="/blog/how-to-download-install-khelo786-apk-pakistan" className="text-accent hover:underline">APK install tutorial</Link>:
          enable install permission for your browser, run the APK, launch Khelo786.
        </p>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Phase 2 — Register &amp; Secure Login</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Use <Link href="/blog/create-khelo786-account-and-login" className="text-accent hover:underline">create account and login guide</Link>:
          mobile OTP, password, optional referral code. Enable phone screen lock before storing credentials.
        </p>
        <div className="relative w-full h-40 rounded-xl overflow-hidden border border-gray-700 mb-8">
          <Image src="/KHELO786-GAME-HERO-LOGO.webp" alt="Khelo786 home lobby" fill className="object-contain bg-black" sizes="896px" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Phase 3 — Fund Your Wallet</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Open deposit → JazzCash or EasyPaisa. Walkthrough:{' '}
          <Link href="/blog/khelo786-deposit-jazzcash-easypaisa-guide" className="text-accent hover:underline">deposit blog guide</Link> and{' '}
          <Link href="/deposit-money-in-khelo786" className="text-accent hover:underline">deposit page</Link>.
        </p>
        <p className="text-gray-300 leading-relaxed mb-8">
          If a welcome offer appears, read wagering rules in the{' '}
          <Link href="/blog/khelo786-welcome-bonus-guide" className="text-accent hover:underline">bonus guide</Link> before accepting.
        </p>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Phase 4 — Understand the Lobby</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Categories typically include cards (Teen Patti, Dragon Tiger), slots, crash, and sports-style markets. The{' '}
          <Link href="/blog/khelo786-app-review-2026" className="text-accent hover:underline">2026 review</Link> explains each type&apos;s pace and risk.
        </p>
        <ul className="text-gray-300 list-disc list-inside space-y-2 mb-8">
          <li>Start at minimum table stakes for your first hour.</li>
          <li>Watch in-game help or rules button—side bets differ per title.</li>
          <li>Do not borrow money to &quot;try one more round.&quot;</li>
        </ul>

        <div className="relative w-full h-52 rounded-xl overflow-hidden border border-gray-700 mb-8">
          <Image src="/KHELO786-GAME-BONUS.webp" alt="Khelo786 promotions tab" fill className="object-cover object-top" sizes="896px" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Phase 5 — Promotions &amp; Daily Habits</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Open the promo / events area for attendance, rescue, rebate, and VIP tiles. Check Message Center for codes.
          Claim only what fits your budget—bonuses increase playtime, not assured profit.
        </p>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Phase 6 — Withdraw Winnings (or Exit)</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Bind your own JazzCash/EasyPaisa, satisfy turnover if you used bonuses, then request payout. Full detail:{' '}
          <Link href="/blog/khelo786-withdraw-money-guide" className="text-accent hover:underline">withdraw blog</Link> and{' '}
          <Link href="/withdraw-money-from-khelo786" className="text-accent hover:underline">withdraw page</Link>.
        </p>
        <p className="text-gray-300 leading-relaxed mb-8">
          After a successful small withdrawal, you understand the full loop. Scale deposits only if you accept entertainment
          cost and legal ambiguity covered in <Link href="/blog/is-khelo786-safe-legal-pakistan" className="text-accent hover:underline">safety &amp; legal article</Link>.
        </p>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Phase 7 — Optional: Share or Earn</h2>
        <p className="text-gray-300 leading-relaxed mb-8">
          Referrals and agent tools exist but income is variable. Read{' '}
          <Link href="/blog/ways-to-earn-money-with-khelo786-2026" className="text-accent hover:underline">ways to earn with Khelo786</Link> with realistic
          expectations—never promise friends guaranteed money.
        </p>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Quick Reference Map</h2>
        <div className="overflow-x-auto mb-10">
          <table className="w-full text-sm text-gray-300 border border-gray-700 rounded-xl overflow-hidden">
            <thead className="bg-secondary text-white">
              <tr>
                <th className="p-3 text-left">Goal</th>
                <th className="p-3 text-left">Where to go</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Install APK', '/blog/how-to-download-install-khelo786-apk-pakistan'],
                ['Login help', '/blog/create-khelo786-account-and-login'],
                ['Add balance', '/blog/khelo786-deposit-jazzcash-easypaisa-guide'],
                ['Cash out', '/blog/khelo786-withdraw-money-guide'],
                ['Bonuses', '/blog/khelo786-welcome-bonus-guide'],
                ['Trust & law', '/blog/is-khelo786-safe-legal-pakistan'],
              ].map(([label, href]) => (
                <tr key={href} className="border-t border-gray-700">
                  <td className="p-3">{label}</td>
                  <td className="p-3">
                    <Link href={href} className="text-accent hover:underline">{href.replace('/blog/', '')}</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-center mb-10">
          <DownloadButton label="DOWNLOAD KHELO786" />
        </div>

        <p className="text-sm text-gray-500 border-t border-gray-800 pt-8">
          <strong className="text-gray-400">18+ only.</strong> Need help with this website? Email{' '}
          <a href="mailto:support@khelo786apk.com.pk" className="text-accent hover:underline">support@khelo786apk.com.pk</a>.
        </p>
      </article>
    </>
  );
}