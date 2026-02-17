"use client";

import { useState } from "react";
import MatchCard from "@/components/MatchCard";
import { matches, leagues } from "@/lib/data";

type PredictionFilter = "all" | "1X2" | "BTTS" | "Over/Under";
type ConfidenceFilter = "all" | "high" | "medium";

export default function PredictionsPage() {
  const [predFilter, setPredFilter] = useState<PredictionFilter>("all");
  const [leagueFilter, setLeagueFilter] = useState<string>("all");
  const [confidenceFilter, setConfidenceFilter] = useState<ConfidenceFilter>("all");

  const filteredMatches = matches.filter((match) => {
    if (leagueFilter !== "all" && match.leagueId !== leagueFilter) return false;

    if (predFilter !== "all") {
      const hasPrediction = match.predictions.some((p) => p.type === predFilter);
      if (!hasPrediction) return false;
    }

    if (confidenceFilter !== "all") {
      const maxConfidence = Math.max(...match.predictions.map((p) => p.confidence));
      if (confidenceFilter === "high" && maxConfidence < 65) return false;
      if (confidenceFilter === "medium" && (maxConfidence < 50 || maxConfidence >= 65)) return false;
    }

    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">
          Football Predictions
        </h1>
        <p className="mt-2 text-text-secondary">
          AI-powered predictions for today&apos;s and upcoming football matches
        </p>
      </div>

      {/* Filters */}
      <div className="mb-6 space-y-4 rounded-xl border border-surface-lighter bg-surface-light p-4 sm:p-5">
        {/* Prediction type */}
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase text-text-muted">
            Market
          </label>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { value: "all", label: "All Markets" },
                { value: "1X2", label: "1X2" },
                { value: "BTTS", label: "BTTS" },
                { value: "Over/Under", label: "Over/Under" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                onClick={() => setPredFilter(opt.value)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  predFilter === opt.value
                    ? "bg-primary text-black"
                    : "bg-surface text-text-secondary hover:bg-surface-lighter hover:text-text-primary"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* League filter */}
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase text-text-muted">
            League
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setLeagueFilter("all")}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                leagueFilter === "all"
                  ? "bg-primary text-black"
                  : "bg-surface text-text-secondary hover:bg-surface-lighter hover:text-text-primary"
              }`}
            >
              All Leagues
            </button>
            {leagues.map((league) => (
              <button
                key={league.id}
                onClick={() => setLeagueFilter(league.id)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  leagueFilter === league.id
                    ? "bg-primary text-black"
                    : "bg-surface text-text-secondary hover:bg-surface-lighter hover:text-text-primary"
                }`}
              >
                {league.flag} {league.name}
              </button>
            ))}
          </div>
        </div>

        {/* Confidence filter */}
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase text-text-muted">
            Confidence
          </label>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { value: "all", label: "All" },
                { value: "high", label: "High (65%+)" },
                { value: "medium", label: "Medium (50-64%)" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                onClick={() => setConfidenceFilter(opt.value)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  confidenceFilter === opt.value
                    ? "bg-primary text-black"
                    : "bg-surface text-text-secondary hover:bg-surface-lighter hover:text-text-primary"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="mb-4 text-sm text-text-muted">
        Showing {filteredMatches.length} of {matches.length} matches
      </div>

      {/* Match grid */}
      {filteredMatches.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {filteredMatches.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-surface-lighter bg-surface-light p-12 text-center">
          <div className="text-lg font-semibold text-text-primary">
            No matches found
          </div>
          <p className="mt-2 text-sm text-text-secondary">
            Try adjusting your filters to see more results.
          </p>
        </div>
      )}
    </div>
  );
}
