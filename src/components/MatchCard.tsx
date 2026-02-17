import Link from "next/link";
import { Match } from "@/lib/types";

function FormBadge({ result }: { result: string }) {
  const color =
    result === "W"
      ? "bg-success"
      : result === "D"
        ? "bg-accent"
        : "bg-danger";
  return (
    <span
      className={`inline-flex h-5 w-5 items-center justify-center rounded text-[10px] font-bold text-white ${color}`}
    >
      {result}
    </span>
  );
}

function ConfidenceBadge({ confidence }: { confidence: number }) {
  const color =
    confidence >= 70
      ? "text-success"
      : confidence >= 50
        ? "text-accent"
        : "text-danger";
  return (
    <span className={`text-sm font-bold ${color}`}>{confidence}%</span>
  );
}

export default function MatchCard({ match }: { match: Match }) {
  const mainPrediction = match.predictions[0];

  return (
    <Link href={`/match/${match.id}`}>
      <div className="group rounded-xl border border-surface-lighter bg-surface-light p-4 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 sm:p-5">
        {/* League & Date */}
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-medium text-primary">{match.league}</span>
          <span className="text-xs text-text-muted">
            {match.date} &middot; {match.time}
          </span>
        </div>

        {/* Teams */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex-1 text-left">
            <div className="mb-1 text-sm font-semibold text-text-primary sm:text-base">
              {match.homeTeam.name}
            </div>
            <div className="flex gap-0.5">
              {match.homeTeam.form.map((r, i) => (
                <FormBadge key={i} result={r} />
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center">
            {match.status === "finished" && match.score ? (
              <div className="text-xl font-bold text-text-primary">
                {match.score.home} - {match.score.away}
              </div>
            ) : match.status === "live" ? (
              <div className="rounded bg-danger/10 px-2 py-1 text-xs font-semibold text-danger">
                LIVE
              </div>
            ) : (
              <div className="text-lg font-bold text-text-muted">VS</div>
            )}
          </div>

          <div className="flex-1 text-right">
            <div className="mb-1 text-sm font-semibold text-text-primary sm:text-base">
              {match.awayTeam.name}
            </div>
            <div className="flex justify-end gap-0.5">
              {match.awayTeam.form.map((r, i) => (
                <FormBadge key={i} result={r} />
              ))}
            </div>
          </div>
        </div>

        {/* Predictions summary */}
        <div className="grid grid-cols-3 gap-2 rounded-lg bg-surface/60 p-3">
          {match.predictions.map((pred) => (
            <div key={pred.type} className="text-center">
              <div className="text-[10px] font-medium uppercase text-text-muted">
                {pred.type}
              </div>
              <div className="text-xs font-semibold text-text-primary">
                {pred.prediction}
              </div>
              <ConfidenceBadge confidence={pred.confidence} />
            </div>
          ))}
        </div>

        {/* AI Confidence bar */}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-[10px] font-medium uppercase text-text-muted">
            AI Confidence
          </span>
          <div className="flex-1 rounded-full bg-surface h-1.5">
            <div
              className="h-1.5 rounded-full bg-primary transition-all"
              style={{ width: `${mainPrediction.confidence}%` }}
            />
          </div>
          <ConfidenceBadge confidence={mainPrediction.confidence} />
        </div>
      </div>
    </Link>
  );
}
