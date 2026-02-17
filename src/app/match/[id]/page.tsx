import Link from "next/link";
import { notFound } from "next/navigation";
import { getMatchById, matches } from "@/lib/data";

export function generateStaticParams() {
  return matches.map((match) => ({ id: match.id }));
}

function StatBar({ label, home, away }: { label: string; home: number; away: number }) {
  const total = home + away || 1;
  return (
    <div className="mb-3">
      <div className="mb-1 flex items-center justify-between text-xs text-text-secondary">
        <span>{home}</span>
        <span className="font-medium text-text-muted">{label}</span>
        <span>{away}</span>
      </div>
      <div className="flex h-2 gap-0.5 overflow-hidden rounded-full">
        <div
          className="rounded-l-full bg-primary transition-all"
          style={{ width: `${(home / total) * 100}%` }}
        />
        <div
          className="rounded-r-full bg-info transition-all"
          style={{ width: `${(away / total) * 100}%` }}
        />
      </div>
    </div>
  );
}

function FormBadge({ result }: { result: string }) {
  const color =
    result === "W"
      ? "bg-success"
      : result === "D"
        ? "bg-accent"
        : "bg-danger";
  return (
    <span className={`inline-flex h-7 w-7 items-center justify-center rounded text-xs font-bold text-white ${color}`}>
      {result}
    </span>
  );
}

export default async function MatchDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const match = getMatchById(id);
  if (!match) notFound();

  const { stats } = match;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back */}
      <Link
        href="/football/predictions"
        className="mb-6 inline-flex items-center gap-1 text-sm text-text-secondary hover:text-primary"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back to predictions
      </Link>

      {/* Match header */}
      <div className="mb-6 rounded-xl border border-surface-lighter bg-surface-light p-6">
        <div className="mb-2 text-center text-sm font-medium text-primary">
          {match.league}
        </div>
        <div className="mb-2 text-center text-xs text-text-muted">
          {match.date} &middot; {match.time}
        </div>

        <div className="flex items-center justify-between gap-6 py-4">
          <div className="flex-1 text-center">
            <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-xl bg-surface text-xl font-bold text-text-primary">
              {match.homeTeam.logo}
            </div>
            <div className="text-lg font-bold text-text-primary">
              {match.homeTeam.name}
            </div>
            <div className="mt-2 flex justify-center gap-1">
              {match.homeTeam.form.map((r, i) => (
                <FormBadge key={i} result={r} />
              ))}
            </div>
          </div>

          <div className="text-2xl font-bold text-text-muted">VS</div>

          <div className="flex-1 text-center">
            <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-xl bg-surface text-xl font-bold text-text-primary">
              {match.awayTeam.logo}
            </div>
            <div className="text-lg font-bold text-text-primary">
              {match.awayTeam.name}
            </div>
            <div className="mt-2 flex justify-center gap-1">
              {match.awayTeam.form.map((r, i) => (
                <FormBadge key={i} result={r} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* AI Predictions */}
        <div className="rounded-xl border border-surface-lighter bg-surface-light p-6">
          <h2 className="mb-4 text-lg font-bold text-text-primary">
            AI Predictions
          </h2>
          <div className="space-y-4">
            {match.predictions.map((pred) => {
              const confidenceColor =
                pred.confidence >= 70
                  ? "text-success"
                  : pred.confidence >= 50
                    ? "text-accent"
                    : "text-danger";
              return (
                <div
                  key={pred.type}
                  className="rounded-lg bg-surface p-4"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase text-text-muted">
                      {pred.type}
                    </span>
                    <span className="text-xs text-text-muted">
                      Odds: {pred.odds.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-base font-semibold text-text-primary">
                      {pred.prediction}
                    </span>
                    <span className={`text-lg font-bold ${confidenceColor}`}>
                      {pred.confidence}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-surface-lighter">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        pred.confidence >= 70
                          ? "bg-success"
                          : pred.confidence >= 50
                            ? "bg-accent"
                            : "bg-danger"
                      }`}
                      style={{ width: `${pred.confidence}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Win Probability */}
        <div className="rounded-xl border border-surface-lighter bg-surface-light p-6">
          <h2 className="mb-4 text-lg font-bold text-text-primary">
            Win Probability
          </h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-lg bg-surface p-3">
              <span className="text-sm text-text-primary">
                {match.homeTeam.name}
              </span>
              <div className="flex items-center gap-2">
                <div className="h-2 w-24 rounded-full bg-surface-lighter">
                  <div
                    className="h-2 rounded-full bg-primary"
                    style={{ width: `${stats.homeWinPct}%` }}
                  />
                </div>
                <span className="text-sm font-bold text-primary">
                  {stats.homeWinPct}%
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-surface p-3">
              <span className="text-sm text-text-primary">Draw</span>
              <div className="flex items-center gap-2">
                <div className="h-2 w-24 rounded-full bg-surface-lighter">
                  <div
                    className="h-2 rounded-full bg-accent"
                    style={{ width: `${stats.drawPct}%` }}
                  />
                </div>
                <span className="text-sm font-bold text-accent">
                  {stats.drawPct}%
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-surface p-3">
              <span className="text-sm text-text-primary">
                {match.awayTeam.name}
              </span>
              <div className="flex items-center gap-2">
                <div className="h-2 w-24 rounded-full bg-surface-lighter">
                  <div
                    className="h-2 rounded-full bg-info"
                    style={{ width: `${stats.awayWinPct}%` }}
                  />
                </div>
                <span className="text-sm font-bold text-info">
                  {stats.awayWinPct}%
                </span>
              </div>
            </div>
          </div>

          {/* Key stats */}
          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-lg bg-surface p-3 text-center">
              <div className="text-xs text-text-muted">BTTS</div>
              <div className="text-lg font-bold text-text-primary">
                {stats.bttsYesPct}%
              </div>
            </div>
            <div className="rounded-lg bg-surface p-3 text-center">
              <div className="text-xs text-text-muted">Over 2.5</div>
              <div className="text-lg font-bold text-text-primary">
                {stats.over25Pct}%
              </div>
            </div>
            <div className="rounded-lg bg-surface p-3 text-center">
              <div className="text-xs text-text-muted">Avg Goals</div>
              <div className="text-lg font-bold text-text-primary">
                {stats.avgGoals}
              </div>
            </div>
          </div>
        </div>

        {/* H2H Record */}
        <div className="rounded-xl border border-surface-lighter bg-surface-light p-6">
          <h2 className="mb-4 text-lg font-bold text-text-primary">
            Head to Head
          </h2>
          <div className="mb-4 text-center text-sm text-text-muted">
            Last {stats.h2h.played} meetings
          </div>
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="rounded-lg bg-surface p-3 text-center">
              <div className="text-2xl font-bold text-primary">
                {stats.h2h.homeWins}
              </div>
              <div className="text-xs text-text-muted">{match.homeTeam.name}</div>
            </div>
            <div className="rounded-lg bg-surface p-3 text-center">
              <div className="text-2xl font-bold text-accent">
                {stats.h2h.draws}
              </div>
              <div className="text-xs text-text-muted">Draws</div>
            </div>
            <div className="rounded-lg bg-surface p-3 text-center">
              <div className="text-2xl font-bold text-info">
                {stats.h2h.awayWins}
              </div>
              <div className="text-xs text-text-muted">{match.awayTeam.name}</div>
            </div>
          </div>
          <div className="rounded-lg bg-surface p-3 text-center">
            <span className="text-xs text-text-muted">Avg Goals per Match: </span>
            <span className="text-sm font-bold text-text-primary">
              {stats.h2h.avgGoals}
            </span>
          </div>
        </div>

        {/* Match Statistics */}
        <div className="rounded-xl border border-surface-lighter bg-surface-light p-6">
          <h2 className="mb-4 text-lg font-bold text-text-primary">
            Match Statistics
          </h2>
          <StatBar
            label="Avg Corners"
            home={stats.corners.home}
            away={stats.corners.away}
          />
          <StatBar
            label="Avg Cards"
            home={stats.cards.home}
            away={stats.cards.away}
          />
          <StatBar
            label="Form (Last 5)"
            home={stats.homeForm}
            away={stats.awayForm}
          />

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-surface p-3 text-center">
              <div className="text-xs text-text-muted">Home Form</div>
              <div className="text-lg font-bold text-primary">
                {stats.homeForm}/15
              </div>
            </div>
            <div className="rounded-lg bg-surface p-3 text-center">
              <div className="text-xs text-text-muted">Away Form</div>
              <div className="text-lg font-bold text-info">
                {stats.awayForm}/15
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
