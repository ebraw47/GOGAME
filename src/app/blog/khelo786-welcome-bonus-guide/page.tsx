import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import BlogPostSchema from '@/components/BlogPostSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import DownloadButton from '@/components/DownloadButton';

const SLUG = 'khelo786-welcome-bonus-guide';
const TITLE = 'Khelo786 Welcome Bonus & Daily Rewards Guide';
const DESCRIPTION =
  'Khelo786 bonuses explained: first deposit, attendance, VIP, rebate, rescue rewards, invites, promo codes—and wagering rules.';
const CANONICAL = `https://khelo786apk.com.pk/blog/${SLUG}`;
const HERO = 'https://khelo786apk.com.pk/KHELO786-GAME-AVAILABLE-BONUS.webp';

export const metadata: Metadata = {
  title: `${TITLE} (2026)`,
  description: DESCRIPTION,
  keywords: ['Khelo786 bonus', 'Khelo786 welcome offer', 'Khelo786 VIP', 'Khelo786 promo code', 'Khelo786 rebate'],
  alternates: { canonical: CANONICAL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: CANONICAL, siteName: 'Khelo786', type: 'article', images: [{ url: HERO, alt: TITLE }] },
};

function BonusBlock({ src, alt, title, children }: { src: string; alt: string; title: string; children: ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-white mb-4">{title}</h2>
      <div className="relative w-full h-56 md:h-64 rounded-xl overflow-hidden border border-gray-700 mb-4">
        <Image src={src} alt={alt} fill className="object-cover object-top" sizes="896px" />
      </div>
      <div className="text-gray-300 leading-relaxed space-y-3 text-sm md:text-base">{children}</div>
    </section>
  );
}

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
        <p className="text-gray-400 mb-8">November 22, 2026 · 12 min read</p>

        <div className="relative w-full h-64 rounded-xl overflow-hidden border border-gray-700 mb-10">
          <Image src="/KHELO786-GAME-AVAILABLE-BONUS.webp" alt="Khelo786 available bonuses hub" fill className="object-cover object-top" priority sizes="896px" />
        </div>

        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          Promotions are a major reason players download <Link href="/" className="text-accent hover:underline font-semibold">Khelo786</Link>,
          but bonuses are not free money. Almost every offer attaches <strong className="text-white">wagering / turnover</strong> requirements,
          expiry timers, and game restrictions. This guide maps each reward tile you see in the APK—using real screenshots—so you know what to
          tap before you <Link href="/deposit-money-in-khelo786" className="text-accent hover:underline">deposit</Link>.
        </p>

        <div className="bg-secondary border border-amber-800/50 rounded-xl p-6 mb-10">
          <p className="text-gray-200 text-sm leading-relaxed">
            <strong className="text-amber-400">Wagering reminder:</strong> Bonus balances usually cannot be withdrawn until you bet a multiple
            of the bonus (e.g. 10x–30x—check in-app numbers). Failing turnover may void the promo. Read each card before opting in.
          </p>
        </div>

        <div className="flex justify-center my-8">
          <DownloadButton size="lg" label="CLAIM BONUSES IN APP" />
        </div>

        <BonusBlock src="/KHELO786-GAME-FIRST-DEPOSIT-BONUS.webp" alt="Khelo786 first deposit bonus" title="First Deposit / Welcome Boost">
          <p>
            New wallets often see a percentage match on the first <Link href="/blog/khelo786-deposit-jazzcash-easypaisa-guide" className="text-accent hover:underline">JazzCash or EasyPaisa deposit</Link>.
            Minimum deposit thresholds apply; depositing below the floor may skip the promo entirely.
          </p>
          <p>Compare fixed PKR rewards vs percentage matches. Higher match usually means higher turnover. Start with the smallest qualifying deposit if you are testing the app.</p>
        </BonusBlock>

        <BonusBlock src="/KHELO786-GAME-DOWNLOAD-BONUS.webp" alt="Khelo786 download bonus" title="Download / Install Rewards">
          <p>Some campaigns reward installing the APK or logging in within 24 hours of registration. These are small edge amounts—good for exploring lobbies, not for expecting profit.</p>
        </BonusBlock>

        <BonusBlock src="/KHELO786-GAME-ATTENDENCE-REWARDS.webp" alt="Khelo786 attendance rewards" title="Daily Attendance & Check-In">
          <p>
            Open the attendance calendar daily; streaks unlock escalating coins or bonus chips. Missing a day may reset the streak. Set a phone reminder if you already play responsibly—do not log in solely for pennies if that triggers overspending.
          </p>
        </BonusBlock>

        <BonusBlock src="/KHELO786-GAME-REBATE.webp" alt="Khelo786 rebate program" title="Rebate on Turnover">
          <p>Rebate promos return a slice of betting volume (win or lose). They soften variance slightly but do not remove house edge. VIP tiers may increase rebate percentages—see VIP sections below.</p>
        </BonusBlock>

        <BonusBlock src="/KHELO786-GAME-CASH-EVERYDAY.webp" alt="Khelo786 cash everyday event" title="Cash Everyday / Missions">
          <p>Short missions—bet X amount on selected games—unlock small cash or coins. Check which game IDs count; betting on excluded tables will not progress the task.</p>
        </BonusBlock>

        <BonusBlock src="/KHELO786-GAME-WEEKLY-RESCUE-REWARD.webp" alt="Khelo786 weekly rescue reward" title="Weekly Rescue Rewards">
          <p>Rescue offers partially refund net losses over a week. Caps and turnover still apply; they are marketing cushions, not insurance. Review weekly rescue alongside daily rescue for overlap.</p>
        </BonusBlock>

        <BonusBlock src="/KHELO786-GAME-DAILY-RESCUE-REWARD-MAX.webp" alt="Khelo786 daily rescue max" title="Daily Rescue (Max Tier)">
          <p>Daily rescue tiers scale with VIP level or deposit history. Higher max rescue sounds attractive—it usually requires higher prior volume. Never chase rescue by depositing more than your budget.</p>
        </BonusBlock>

        <BonusBlock src="/KHELO786-GAME-VIP.webp" alt="Khelo786 VIP program" title="VIP Program Overview">
          <p>VIP lanes add faster support labels, better rebates, and exclusive tasks. Levels climb with cumulative deposit and play metrics shown in-app. Benefits vary; no guaranteed withdrawal priority is promised here.</p>
        </BonusBlock>

        <BonusBlock src="/KHELO-786-GAME-VIP2.webp" alt="Khelo786 VIP level 2 perks" title="VIP Level Progression">
          <p>Second-tier VIP screens show upgraded perks—custom avatars, higher limits, or special draws. Progress bars are opaque; play within your means instead of grinding levels.</p>
        </BonusBlock>

        <BonusBlock src="/KHELO786-GAME-VIP-DEPOSIT-TASK.webp" alt="Khelo786 VIP deposit task" title="VIP Deposit Tasks">
          <p>Time-limited deposit missions unlock VIP points. Pair only with planned deposits, not impulsive top-ups after a loss.</p>
        </BonusBlock>

        <BonusBlock src="/KHELO786-GAME-BETTING-TASK.webp" alt="Khelo786 betting task" title="Betting Tasks">
          <p>Bet-volume tasks reward hitting thresholds on specific categories. Useful for tracking session length; stop when you hit budget, even if the task is incomplete.</p>
        </BonusBlock>

        <BonusBlock src="/KHELO786-GAME-INVITATION-CHALLANGE.webp" alt="Khelo786 invitation challenge" title="Invitation Challenge & Referrals">
          <p>
            Share your invite link; when friends register and deposit, you may earn coins or commission per program rules. Ethical sharing means disclosing risks—see{' '}
            <Link href="/blog/ways-to-earn-money-with-khelo786-2026" className="text-accent hover:underline">ways to earn with Khelo786</Link>.
          </p>
        </BonusBlock>

        <BonusBlock src="/KHELO786-GAME-AGENT-DAILY-COMISSION.webp" alt="Khelo786 agent daily commission" title="Agent Daily Commission">
          <p>Agent dashboards pay recurring commission on downline activity. This is a commercial role with compliance expectations; income fluctuates and is not salaried.</p>
        </BonusBlock>

        <BonusBlock src="/KHELO786-GAME-TEAM-CLUB.webp" alt="Khelo786 team club" title="Team Club Events">
          <p>Team club modes let groups cooperate on pooled targets for shared rewards. Clarify rules with teammates before contributing—disputes are common when terms are vague.</p>
        </BonusBlock>

        <BonusBlock src="/KHELO786-GAME-TOTAL-REWARDS.webp" alt="Khelo786 total rewards summary" title="Total Rewards Dashboard">
          <p>The total rewards screen aggregates pending and claimed items. Use it before <Link href="/blog/khelo786-withdraw-money-guide" className="text-accent hover:underline">withdrawing</Link> to see what is still locked.</p>
        </BonusBlock>

        <BonusBlock src="/KHELO786-GAME-PROMO-CODE.webp" alt="Khelo786 promo code entry" title="Promo Codes">
          <p>Codes arrive via message center or partner streams. Enter before deposit if instructions say so. Expired codes fail silently—double-check spelling.</p>
        </BonusBlock>

        <BonusBlock src="/KHELO786-GAME-MESSAGE-CENTER.webp" alt="Khelo786 message center" title="Message Center">
          <p>Official promos and maintenance notices land here. Scam DMs outside the app are not message center—ignore them.</p>
        </BonusBlock>

        <h2 className="text-2xl font-bold text-white mt-12 mb-4">Smart Bonus Checklist</h2>
        <ul className="text-gray-300 list-disc list-inside space-y-2 mb-10">
          <li>Read turnover multiplier and deadline on every card.</li>
          <li>Separate &quot;withdrawable balance&quot; from &quot;bonus balance&quot; in wallet UI.</li>
          <li>Prefer one promo at a time to avoid conflicting rules.</li>
          <li>After a test deposit, try a small withdrawal per <Link href="/withdraw-money-from-khelo786" className="text-accent hover:underline">withdraw guide</Link>.</li>
        </ul>

        <div className="flex justify-center mb-10">
          <DownloadButton label="DOWNLOAD & SEE PROMOS" />
        </div>

        <p className="text-sm text-gray-500 border-t border-gray-800 pt-8">
          <strong className="text-gray-400">18+ only.</strong> Promotions change without notice on khelo786apk.com.pk. This article does not guarantee any bonus amount.
        </p>
      </article>
    </>
  );
}