import Link from "next/link";
import MatchCard from "@/components/MatchCard";
import { leagues, matches } from "@/lib/data";

export default function LeaguesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">Leagues</h1>
        <p className="mt-2 text-text-secondary">
          Browse predictions by league. We cover all major football competitions worldwide.
        </p>
      </div>

      {/* League grid */}
      <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {leagues.map((league) => {
          const leagueMatches = matches.filter(
            (m) => m.leagueId === league.id
          );
          return (
            <Link
              key={league.id}
              href={`#${league.id}`}
              className="group flex flex-col items-center rounded-xl border border-surface-lighter bg-surface-light p-5 text-center transition-colors hover:border-primary/30"
            >
              <span className="text-4xl">{league.flag}</span>
              <span className="mt-3 text-base font-semibold text-text-primary group-hover:text-primary">
                {league.name}
              </span>
              <span className="text-xs text-text-muted">{league.country}</span>
              <span className="mt-2 rounded-full bg-surface px-3 py-1 text-xs font-medium text-primary">
                {leagueMatches.length} matches
              </span>
            </Link>
          );
        })}
      </div>

      {/* League sections with matches */}
      {leagues.map((league) => {
        const leagueMatches = matches.filter((m) => m.leagueId === league.id);
        if (leagueMatches.length === 0) return null;

        return (
          <section key={league.id} id={league.id} className="mb-10">
            <div className="mb-4 flex items-center gap-3">
              <span className="text-2xl">{league.flag}</span>
              <div>
                <h2 className="text-xl font-bold text-text-primary">
                  {league.name}
                </h2>
                <p className="text-xs text-text-muted">{league.country}</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {leagueMatches.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
