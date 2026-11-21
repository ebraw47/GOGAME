import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import BlogPostSchema from '@/components/BlogPostSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import DownloadButton from '@/components/DownloadButton';

const SLUG = 'how-to-download-install-khelo786-apk-pakistan';
const TITLE = 'How to Download & Install Khelo786 APK in Pakistan';
const DESCRIPTION =
  'Install Khelo786 on Android: official APK download, enable unknown sources, avoid fake apps, and fix common install errors.';
const CANONICAL = `https://khelo786apk.com.pk/blog/${SLUG}`;
const HERO = 'https://khelo786apk.com.pk/KHELO786-GAME-DOWNLOAD-BONUS.webp';

export const metadata: Metadata = {
  title: `${TITLE} (2026)`,
  description: DESCRIPTION,
  keywords: [
    'Khelo786 APK download',
    'install Khelo786 Pakistan',
    'Khelo786 unknown sources',
    'Khelo786 Android APK',
    'fake Khelo786 APK',
  ],
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    siteName: 'Khelo786',
    type: 'article',
    images: [{ url: HERO, width: 1200, height: 630, alt: TITLE }],
  },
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
          <Link href="/" className="hover:text-accent">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/blog" className="hover:text-accent">Blog</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-300">{TITLE}</span>
        </nav>

        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{TITLE}</h1>
        <p className="text-gray-400 mb-8">November 22, 2026 · 10 min read</p>

        <div className="relative w-full h-64 md:h-80 rounded-xl overflow-hidden border border-gray-700 mb-10">
          <Image src="/KHELO786-GAME-DOWNLOAD-BONUS.webp" alt="Download Khelo786 APK Pakistan" fill className="object-cover object-top" priority sizes="896px" />
        </div>

        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          <Link href="/" className="text-accent hover:underline font-semibold">Khelo786</Link> is distributed as an Android APK
          because real-money gaming apps are often absent from Google Play in Pakistan. This tutorial shows a safe{' '}
          <strong className="text-white">five-step install path</strong>, how to turn on &quot;Install unknown apps&quot; only when
          needed, and how to spot cloned APKs that steal login details.
        </p>

        <div className="flex justify-center my-10">
          <DownloadButton size="lg" label="DOWNLOAD OFFICIAL APK" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Before You Download</h2>
        <ul className="text-gray-300 space-y-2 mb-6 list-disc list-inside">
          <li>Android 6.0 or newer with at least 500 MB free storage (APK is ~20 MB; cache grows with play).</li>
          <li>Stable mobile data or Wi‑Fi—corrupted downloads cause &quot;App not installed&quot; errors.</li>
          <li>Players must be <strong className="text-white">18+</strong> and understand local laws around gaming.</li>
          <li>Use our <Link href="/download-khelo786" className="text-accent hover:underline">download Khelo786</Link> page or the button above—not random Telegram files.</li>
        </ul>

        <h2 className="text-2xl font-bold text-white mt-12 mb-6">5-Step APK Installation</h2>
        <div className="space-y-6 mb-10">
          {[
            {
              step: 1,
              title: 'Get the official APK file',
              body: 'Open the referral/download URL from khelo786apk.com.pk. Wait until the .apk file finishes downloading completely. If the file size looks unusually tiny (a few KB), delete it and retry— that is often an HTML error page, not an APK.',
            },
            {
              step: 2,
              title: 'Allow installs from your browser or file manager',
              body: 'Go to Settings → Apps → Special access → Install unknown apps (wording varies by brand). Enable permission only for Chrome, Samsung Internet, or Files—the app you will use to open the APK. You can disable this again after installation.',
            },
            {
              step: 3,
              title: 'Open the APK and confirm the prompt',
              body: 'Tap the download notification or find the file in Downloads. Android shows the app name and permissions. If the label does not mention Khelo786 or the icon looks wrong, cancel and re-download from the official link.',
            },
            {
              step: 4,
              title: 'Install and launch',
              body: 'Tap Install, wait for success, then Open. First launch may download extra assets; keep the connection on.',
            },
            {
              step: 5,
              title: 'Register or log in',
              body: (
                <>
                  New users should follow our{' '}
                  <Link href="/blog/create-khelo786-account-and-login" className="text-accent hover:underline">account setup guide</Link>.
                  Returning players log in with phone + password. Never share OTP with anyone posing as support.
                </>
              ),
            },
          ].map((item) => (
            <div key={item.step} className="bg-secondary rounded-xl p-6 border border-gray-700 flex gap-4">
              <span className="flex-shrink-0 w-10 h-10 rounded-full bg-[#0a1614] text-white font-bold flex items-center justify-center">{item.step}</span>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{item.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center my-8">
          <DownloadButton label="DOWNLOAD NOW" />
        </div>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Enable Unknown Sources (Brand Examples)</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Google removed the global &quot;Unknown sources&quot; toggle years ago. Now you approve each app that can install APKs:
        </p>
        <div className="bg-secondary rounded-xl p-6 mb-8 text-gray-300 text-sm space-y-2">
          <p><strong className="text-white">Samsung:</strong> Settings → Biometrics and security → Install unknown apps → select your browser → Allow.</p>
          <p><strong className="text-white">Xiaomi / Redmi:</strong> Settings → Privacy → Special permissions → Install unknown apps.</p>
          <p><strong className="text-white">Oppo / Realme:</strong> Settings → Security → Install unknown apps.</p>
        </div>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Fake APK Warning Signs</h2>
        <div className="relative w-full h-48 rounded-xl overflow-hidden border border-red-900/50 mb-6">
          <Image src="/KHELO786-GAME-HERO-LOGO.webp" alt="Verify authentic Khelo786 logo" fill className="object-contain bg-black p-4" sizes="896px" />
        </div>
        <ul className="text-gray-300 space-y-2 mb-8 list-disc list-inside">
          <li>APK shared only on WhatsApp groups with &quot;premium cracked&quot; claims.</li>
          <li>Sites that ask for JazzCash upfront before you can download.</li>
          <li>Apps requesting Accessibility or SMS permissions unrelated to gaming.</li>
          <li>Login screens that look like Khelo786 but use a different URL in WebView.</li>
        </ul>
        <p className="text-gray-300 leading-relaxed mb-6">
          When in doubt, compare with the walkthrough in our{' '}
          <Link href="/blog/is-khelo786-safe-legal-pakistan" className="text-accent hover:underline">safety guide</Link> and
          reinstall from <Link href="/download-khelo786" className="text-accent hover:underline">the official download hub</Link>.
        </p>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Troubleshooting</h2>
        <div className="space-y-4 mb-10 text-gray-300 text-sm">
          <p><strong className="text-white">Parse error:</strong> Re-download; file truncated. Clear browser cache if repeats.</p>
          <p><strong className="text-white">App not installed:</strong> Uninstall older clones with the same name, reboot, retry.</p>
          <p><strong className="text-white">Blocked by Play Protect:</strong> Play Protect flags many sideloaded apps. Research the source; if you trust khelo786apk.com.pk, you may still proceed at your own risk.</p>
        </div>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">What to Do After Install</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Read the <Link href="/blog/khelo786-app-review-2026" className="text-accent hover:underline">2026 app review</Link>, then
          follow <Link href="/blog/how-to-use-khelo786-app-pakistan-guide" className="text-accent hover:underline">beginner usage steps</Link> before
          making a large <Link href="/deposit-money-in-khelo786" className="text-accent hover:underline">deposit</Link>. Start small.
        </p>

        <p className="text-sm text-gray-500 border-t border-gray-800 pt-8">
          <strong className="text-gray-400">18+ only.</strong> Sideloading APKs carries security responsibility. Download only from
          sources you trust. Email{' '}
          <a href="mailto:support@khelo786apk.com.pk" className="text-accent hover:underline">support@khelo786apk.com.pk</a> for site help.
        </p>
      </article>
    </>
  );
}