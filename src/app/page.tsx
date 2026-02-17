import Link from "next/link";
import MatchCard from "@/components/MatchCard";
import { matches, leagues } from "@/lib/data";

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-primary">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "AI-Powered Predictions",
    description: "Our algorithms analyze thousands of data points to deliver accurate match predictions with confidence scores.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-primary">
        <path d="M9 19V6l12-3v13M9 19c0 1.1-1.3 2-3 2s-3-.9-3-2 1.3-2 3-2 3 .9 3 2zm12-3c0 1.1-1.3 2-3 2s-3-.9-3-2 1.3-2 3-2 3 .9 3 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Detailed Match Stats",
    description: "Head-to-head records, form analysis, goals, corners, cards, and more for every match.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-primary">
        <path d="M16 8v8m-8-4v4m4-12v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
    title: "Acca Builder",
    description: "Combine AI-powered tips into custom accumulators. Build the perfect bet for your style.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-primary">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Value Betting",
    description: "Find bets where the odds are in your favor. Our AI identifies value opportunities the bookmakers miss.",
  },
];

export default function HomePage() {
  const topMatches = matches.slice(0, 4);
  const topLeagues = leagues.slice(0, 6);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-surface-lighter bg-surface">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
              AI-Powered Football Predictions
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              Smarter Bets.{" "}
              <span className="text-primary">Better Results.</span>
            </h1>
            <p className="mt-4 text-lg text-text-secondary sm:text-xl">
              Data-driven football predictions, detailed match statistics, and
              intelligent tools to help you win more often — instead of betting
              in the dark.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/football/predictions"
                className="w-full rounded-xl bg-primary px-8 py-3.5 text-base font-semibold text-black transition-colors hover:bg-primary-dark sm:w-auto"
              >
                View Today&apos;s Predictions
              </Link>
              <Link
                href="/football/acca"
                className="w-full rounded-xl border border-surface-lighter bg-surface-light px-8 py-3.5 text-base font-semibold text-text-primary transition-colors hover:border-primary/40 hover:bg-surface-lighter sm:w-auto"
              >
                Build an Acca
              </Link>
            </div>
          </div>

          {/* Stats bar */}
          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { value: "94%", label: "AI Accuracy Rate" },
              { value: "500+", label: "Daily Predictions" },
              { value: "50+", label: "Leagues Covered" },
              { value: "Free", label: "To Get Started" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-surface-lighter bg-surface-light/50 p-4 text-center"
              >
                <div className="text-2xl font-bold text-primary sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-text-secondary">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Matches */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-text-primary sm:text-3xl">
              Top Picks Today
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              Our highest confidence predictions for upcoming matches
            </p>
          </div>
          <Link
            href="/football/predictions"
            className="text-sm font-medium text-primary hover:text-primary-light"
          >
            View all &rarr;
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
          {topMatches.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-surface-lighter bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-text-primary sm:text-3xl">
              Why SmartBet?
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              Everything you need to make smarter betting decisions
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-surface-lighter bg-surface-light p-6 transition-colors hover:border-primary/30"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  {feature.icon}
                </div>
                <h3 className="mb-2 text-base font-semibold text-text-primary">
                  {feature.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leagues */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-text-primary sm:text-3xl">
              Popular Leagues
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              Predictions available for all major football leagues
            </p>
          </div>
          <Link
            href="/leagues"
            className="text-sm font-medium text-primary hover:text-primary-light"
          >
            All leagues &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {topLeagues.map((league) => (
            <Link
              key={league.id}
              href={`/leagues?league=${league.id}`}
              className="flex flex-col items-center rounded-xl border border-surface-lighter bg-surface-light p-4 text-center transition-colors hover:border-primary/30"
            >
              <span className="text-3xl">{league.flag}</span>
              <span className="mt-2 text-sm font-semibold text-text-primary">
                {league.name}
              </span>
              <span className="text-xs text-text-muted">
                {league.matchCount} matches
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-surface-lighter bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-text-primary sm:text-3xl">
              Ready to Bet Smarter?
            </h2>
            <p className="mt-3 text-text-secondary">
              Join thousands of bettors using AI-powered predictions to make
              informed decisions. Start for free today.
            </p>
            <Link
              href="/football/predictions"
              className="mt-6 inline-block rounded-xl bg-primary px-8 py-3.5 text-base font-semibold text-black transition-colors hover:bg-primary-dark"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
