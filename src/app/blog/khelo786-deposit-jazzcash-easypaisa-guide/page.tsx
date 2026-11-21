import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import BlogPostSchema from '@/components/BlogPostSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import DownloadButton from '@/components/DownloadButton';

const SLUG = 'khelo786-deposit-jazzcash-easypaisa-guide';
const TITLE = 'Khelo786 Deposit Guide: JazzCash & EasyPaisa';
const DESCRIPTION =
  'Deposit on Khelo786 with JazzCash or EasyPaisa: step-by-step cashier flow, transaction ID tips, delays, and PIN/OTP safety.';
const CANONICAL = `https://khelo786apk.com.pk/blog/${SLUG}`;
const HERO = 'https://khelo786apk.com.pk/khelo786-game-deposit.webp';

export const metadata: Metadata = {
  title: `${TITLE} (2026)`,
  description: DESCRIPTION,
  keywords: ['Khelo786 deposit', 'JazzCash Khelo786', 'EasyPaisa Khelo786', 'add money Khelo786 Pakistan'],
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
        <p className="text-gray-400 mb-8">November 22, 2026 · 8 min read</p>

        <div className="relative w-full h-72 rounded-xl overflow-hidden border border-gray-700 mb-10">
          <Image src="/khelo786-game-deposit.webp" alt="Khelo786 deposit JazzCash EasyPaisa QR screen" fill className="object-cover object-top" priority sizes="896px" />
        </div>

        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          Depositing is how you fund real tables in <Link href="/" className="text-accent hover:underline font-semibold">Khelo786</Link>. Pakistani
          players typically use <strong className="text-white">JazzCash</strong> or <strong className="text-white">EasyPaisa</strong> because
          they are already on every phone. This guide mirrors our detailed{' '}
          <Link href="/deposit-money-in-khelo786" className="text-accent hover:underline">deposit money in Khelo786</Link> page with blog-friendly
          troubleshooting notes.
        </p>

        <div className="flex justify-center my-10">
          <DownloadButton label="OPEN APP & DEPOSIT" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Before You Deposit</h2>
        <ul className="text-gray-300 list-disc list-inside space-y-2 mb-8">
          <li>Complete <Link href="/blog/create-khelo786-account-and-login" className="text-accent hover:underline">registration</Link> with OTP.</li>
          <li>Ensure wallet balance covers amount + any JazzCash/EasyPaisa fee.</li>
          <li>Read first-deposit promo terms in our <Link href="/blog/khelo786-welcome-bonus-guide" className="text-accent hover:underline">bonus guide</Link>—wagering applies.</li>
        </ul>

        <h2 className="text-2xl font-bold text-white mt-12 mb-6">JazzCash Deposit Steps</h2>
        <ol className="text-gray-300 space-y-3 mb-8 list-decimal list-inside leading-relaxed">
          <li>Log in → open Wallet / Deposit / Recharge (menu labels vary by update).</li>
          <li>Select <strong className="text-white">JazzCash</strong> and enter amount in PKR.</li>
          <li>Confirm; app may show merchant details or open JazzCash approval screen.</li>
          <li>Approve payment inside JazzCash with your PIN—never type PIN into chat.</li>
          <li>Wait for success toast; balance should update. Screenshot the JazzCash receipt showing Transaction ID.</li>
        </ol>

        <h2 className="text-2xl font-bold text-white mt-12 mb-6">EasyPaisa Deposit Steps</h2>
        <ol className="text-gray-300 space-y-3 mb-8 list-decimal list-inside leading-relaxed">
          <li>Choose EasyPaisa in the cashier and enter amount.</li>
          <li>Follow redirect or USSD-style prompt on your EasyPaisa app.</li>
          <li>Authorize with PIN; return to Khelo786 to confirm credit.</li>
          <li>Save receipt / transaction reference for support tickets.</li>
        </ol>

        <div className="bg-secondary rounded-xl p-6 border border-amber-900/40 mb-8">
          <h3 className="text-lg font-semibold text-amber-400 mb-2">Never share PIN or OTP</h3>
          <p className="text-gray-300 text-sm leading-relaxed">
            Fraudsters impersonate &quot;Khelo786 recharge agents&quot; asking for OTP to &quot;speed up&quot; deposits. Legitimate top-ups never
            need your JazzCash PIN in Telegram. If money left your wallet but game balance is empty after 30–60 minutes, contact in-app
            support with transaction ID—not your PIN.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">When Deposits Delay</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Peak cricket nights and salary weeks overload payment rails. If status shows pending:
        </p>
        <ul className="text-gray-300 list-disc list-inside space-y-2 mb-8">
          <li>Pull down to refresh balance; kill and reopen app once.</li>
          <li>Verify JazzCash/EasyPaisa app shows debit—not just &quot;processing.&quot;</li>
          <li>Do not deposit again immediately; duplicate payments complicate refunds.</li>
          <li>Email <a href="mailto:support@khelo786apk.com.pk" className="text-accent hover:underline">support@khelo786apk.com.pk</a> with ID and timestamp.</li>
        </ul>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Deposit Limits &amp; Receipts</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          JazzCash and EasyPaisa apply their own daily limits based on account level. If the app allows a higher deposit than your wallet tier,
          the wallet app will block the debit first—lower the Khelo786 amount. Always archive screenshots with date, amount, and Transaction ID;
          support cannot help without them.
        </p>
        <p className="text-gray-300 leading-relaxed mb-8">
          First-time deposits sometimes qualify for a boost—confirm in the promo tab before paying, then cross-check turnover in the{' '}
          <Link href="/blog/khelo786-welcome-bonus-guide" className="text-accent hover:underline">welcome bonus guide</Link>. Accidentally skipping a promo
          is common when users rush during cricket breaks.
        </p>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Deposit FAQ</h2>
        <div className="space-y-4 mb-10 text-gray-300 text-sm">
          <p><strong className="text-white">Money left JazzCash but balance is zero?</strong> Wait 60 minutes, refresh once, then contact support with TX ID—do not triple deposit.</p>
          <p><strong className="text-white">Can I use someone else&apos;s JazzCash?</strong> No—deposits should come from wallets you own; mismatched names cause withdrawal issues later.</p>
          <p><strong className="text-white">Minimum deposit?</strong> Shown in-app; often a few hundred PKR. Below minimum may fail silently.</p>
        </div>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Responsible Deposit Habits</h2>
        <p className="text-gray-300 leading-relaxed mb-8">
          Set a monthly entertainment budget separate from rent and groceries. Deposits are not investments; expected value for most
          players is negative over time. When you are ready to cash out wins, read{' '}
          <Link href="/blog/khelo786-withdraw-money-guide" className="text-accent hover:underline">the withdrawal guide</Link> and{' '}
          <Link href="/withdraw-money-from-khelo786" className="text-accent hover:underline">withdraw money from Khelo786</Link> steps.
        </p>

        <div className="flex justify-center mb-10">
          <DownloadButton label="DEPOSIT NOW" />
        </div>

        <p className="text-sm text-gray-500 border-t border-gray-800 pt-8">
          <strong className="text-gray-400">18+ only.</strong> Payment limits depend on your wallet tier and app rules. This guide is educational, not financial advice.
        </p>
      </article>
    </>
  );
}