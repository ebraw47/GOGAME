import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import BlogPostSchema from '@/components/BlogPostSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import DownloadButton from '@/components/DownloadButton';

const SLUG = 'create-khelo786-account-and-login';
const TITLE = 'How to Create a Khelo786 Account and Login';
const DESCRIPTION =
  'Register on Khelo786 with OTP, set a strong password, log in safely, and avoid account takeover scams in Pakistan.';
const CANONICAL = `https://khelo786apk.com.pk/blog/${SLUG}`;
const HERO = 'https://khelo786apk.com.pk/khelo786-game-register.webp';

export const metadata: Metadata = {
  title: `${TITLE} | Step-by-Step`,
  description: DESCRIPTION,
  keywords: ['Khelo786 register', 'Khelo786 login', 'Khelo786 OTP', 'Khelo786 account Pakistan'],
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
        <p className="text-gray-400 mb-8">November 22, 2026 · 5 min read</p>

        <div className="relative w-full h-72 rounded-xl overflow-hidden border border-gray-700 mb-10">
          <Image src="/khelo786-game-register.webp" alt="Khelo786 register screen Pakistan" fill className="object-cover object-top" priority sizes="896px" />
        </div>

        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          After you <Link href="/blog/how-to-download-install-khelo786-apk-pakistan" className="text-accent hover:underline">install the Khelo786 APK</Link>,
          registration takes a few minutes. You need an active Pakistani mobile number for OTP, a password only you know, and basic caution so
          strangers never capture your session.
        </p>

        <div className="flex justify-center my-10">
          <DownloadButton size="lg" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Create a New Account</h2>
        <ol className="list-decimal list-inside text-gray-300 space-y-4 mb-8 leading-relaxed">
          <li>Open Khelo786 and tap <strong className="text-white">Register</strong> or Sign Up.</li>
          <li>Enter your mobile number (11 digits starting with 03). Use a SIM you control long-term—wallet binding later uses the same identity.</li>
          <li>Request OTP. Enter the code promptly; if it never arrives, check signal, disable DND filters, and wait before spamming resend.</li>
          <li>Set a password: mix letters, numbers, and symbols. Do not reuse your JazzCash PIN or banking password.</li>
          <li>Confirm any referral code only if you trust the person who invited you—codes can affect bonuses, not guaranteed profit.</li>
          <li>Agree to terms if prompted, then land on the home lobby.</li>
        </ol>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Login Each Time You Play</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          On return visits, tap Login, enter phone + password. If the app adds fingerprint unlock, enable it only on a phone
          with a screen lock you trust. Never tick &quot;remember me&quot; on borrowed devices.
        </p>
        <div className="bg-secondary border border-gray-700 rounded-xl p-6 mb-8">
          <h3 className="text-lg font-semibold text-accent mb-2">Forgot password?</h3>
          <p className="text-gray-300 text-sm leading-relaxed">
            Use in-app Forgot Password and verify with OTP. If someone on social media offers to &quot;reset&quot; your account for a fee, decline—that is a scam.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Password &amp; OTP Safety</h2>
        <ul className="text-gray-300 space-y-2 mb-8 list-disc list-inside">
          <li>Khelo786 staff will not ask for your password or wallet PIN over WhatsApp.</li>
          <li>Do not screenshot OTP messages to group chats.</li>
          <li>Turn on your phone screen lock; gaming wallets are targets on stolen phones.</li>
          <li>Log out before selling or handing off a device.</li>
        </ul>
        <p className="text-gray-300 mb-6">
          More hygiene tips live in our <Link href="/blog/is-khelo786-safe-legal-pakistan" className="text-accent hover:underline">safety guide</Link>.
        </p>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Device &amp; SIM Tips</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Register on the phone you play on daily. Switching devices later may trigger extra verification. If your SIM swaps frequently
          (dual-SIM juggling), stick to one number so OTP and wallet binding stay aligned. Slow networks cause OTP expiry—move near a window or
          toggle airplane mode once if codes stall.
        </p>
        <p className="text-gray-300 leading-relaxed mb-8">
          Already installed from our{' '}
          <Link href="/download-khelo786" className="text-accent hover:underline">download hub</Link>? Make sure you are not opening a
          clone app with a similar icon—compare with the{' '}
          <Link href="/blog/how-to-download-install-khelo786-apk-pakistan" className="text-accent hover:underline">APK install article</Link>.
        </p>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">After Registration: Deposits &amp; Play</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Once inside, explore free lobby previews if available, then read{' '}
          <Link href="/blog/khelo786-deposit-jazzcash-easypaisa-guide" className="text-accent hover:underline">how to deposit via JazzCash or EasyPaisa</Link>.
          For a full timeline from install to cash-out, see{' '}
          <Link href="/blog/how-to-use-khelo786-app-pakistan-guide" className="text-accent hover:underline">the beginner app guide</Link>.
        </p>
        <p className="text-gray-300 leading-relaxed mb-8">
          Before funding, skim the <Link href="/blog/khelo786-app-review-2026" className="text-accent hover:underline">2026 review</Link> so you know
          which game categories match your risk tolerance.
        </p>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Account FAQ</h2>
        <div className="space-y-5 mb-10 text-gray-300 text-sm leading-relaxed">
          <div>
            <h3 className="text-white font-semibold">Can I register two accounts on one phone?</h3>
            <p>Most terms allow one primary account per user. Multi-accounting can freeze withdrawals—use a single profile.</p>
          </div>
          <div>
            <h3 className="text-white font-semibold">Why does login fail after an update?</h3>
            <p>Reinstall from the official APK if package mismatches occur. Clear app cache once before contacting support.</p>
          </div>
          <div>
            <h3 className="text-white font-semibold">Is email registration required?</h3>
            <p>Phone OTP is standard for Pakistan; email may be optional depending on the build. Add recovery options only through in-app settings.</p>
          </div>
        </div>

        <div className="flex justify-center mb-10">
          <DownloadButton label="REGISTER IN APP" />
        </div>

        <p className="text-sm text-gray-500 border-t border-gray-800 pt-8">
          <strong className="text-gray-400">18+ only.</strong> One account per person is standard; duplicate accounts may violate terms and block withdrawals.
          Questions: <a href="mailto:support@khelo786apk.com.pk" className="text-accent hover:underline">support@khelo786apk.com.pk</a>.
        </p>
      </article>
    </>
  );
}