"use client";

import { useState } from "react";
import { matches } from "@/lib/data";
import { Match, AccaSelection } from "@/lib/types";

function FormBadge({ result }: { result: string }) {
  const color =
    result === "W"
      ? "bg-success"
      : result === "D"
        ? "bg-accent"
        : "bg-danger";
  return (
    <span className={`inline-flex h-5 w-5 items-center justify-center rounded text-[10px] font-bold text-white ${color}`}>
      {result}
    </span>
  );
}

export default function AccaBuilderPage() {
  const [selections, setSelections] = useState<AccaSelection[]>([]);
  const [stake, setStake] = useState<number>(10);

  const addSelection = (match: Match, betType: string, selection: string, odds: number) => {
    const existing = selections.find((s) => s.matchId === match.id);
    if (existing) {
      setSelections(
        selections.map((s) =>
          s.matchId === match.id ? { ...s, betType, selection, odds } : s
        )
      );
    } else {
      setSelections([...selections, { matchId: match.id, match, betType, selection, odds }]);
    }
  };

  const removeSelection = (matchId: string) => {
    setSelections(selections.filter((s) => s.matchId !== matchId));
  };

  const totalOdds = selections.reduce((acc, s) => acc * s.odds, 1);
  const potentialReturn = stake * totalOdds;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">Acca Builder</h1>
        <p className="mt-2 text-text-secondary">
          Build your accumulator bet with AI-powered selections. Click on a prediction to add it to your slip.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Match list */}
        <div className="lg:col-span-2 space-y-3">
          {matches.map((match) => {
            const isSelected = selections.some((s) => s.matchId === match.id);
            const selectedBet = selections.find((s) => s.matchId === match.id);

            return (
              <div
                key={match.id}
                className={`rounded-xl border p-4 transition-colors ${
                  isSelected
                    ? "border-primary/50 bg-primary/5"
                    : "border-surface-lighter bg-surface-light"
                }`}
              >
                {/* Match info */}
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-medium text-primary">
                    {match.league}
                  </span>
                  <span className="text-xs text-text-muted">
                    {match.date} &middot; {match.time}
                  </span>
                </div>

                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-text-primary">
                      {match.homeTeam.name}
                    </div>
                    <div className="mt-1 flex gap-0.5">
                      {match.homeTeam.form.map((r, i) => (
                        <FormBadge key={i} result={r} />
                      ))}
                    </div>
                  </div>
                  <div className="text-sm font-bold text-text-muted">VS</div>
                  <div className="flex-1 text-right">
                    <div className="text-sm font-semibold text-text-primary">
                      {match.awayTeam.name}
                    </div>
                    <div className="mt-1 flex justify-end gap-0.5">
                      {match.awayTeam.form.map((r, i) => (
                        <FormBadge key={i} result={r} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bet options */}
                <div className="grid grid-cols-3 gap-2">
                  {match.predictions.map((pred) => {
                    const isThisSelected =
                      selectedBet?.betType === pred.type &&
                      selectedBet?.selection === pred.prediction;

                    return (
                      <button
                        key={pred.type}
                        onClick={() =>
                          isThisSelected
                            ? removeSelection(match.id)
                            : addSelection(match, pred.type, pred.prediction, pred.odds)
                        }
                        className={`rounded-lg p-2.5 text-center transition-colors ${
                          isThisSelected
                            ? "bg-primary text-black ring-2 ring-primary"
                            : "bg-surface hover:bg-surface-lighter"
                        }`}
                      >
                        <div className={`text-[10px] font-medium uppercase ${isThisSelected ? "text-black/60" : "text-text-muted"}`}>
                          {pred.type}
                        </div>
                        <div className={`text-xs font-semibold ${isThisSelected ? "text-black" : "text-text-primary"}`}>
                          {pred.prediction}
                        </div>
                        <div className={`text-sm font-bold ${isThisSelected ? "text-black" : "text-primary"}`}>
                          {pred.odds.toFixed(2)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bet slip */}
        <div className="lg:col-span-1">
          <div className="sticky top-20 rounded-xl border border-surface-lighter bg-surface-light p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-text-primary">Bet Slip</h2>
              <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-bold text-black">
                {selections.length}
              </span>
            </div>

            {selections.length === 0 ? (
              <div className="rounded-lg bg-surface p-6 text-center">
                <div className="text-sm text-text-muted">
                  Click on predictions to add them to your accumulator
                </div>
              </div>
            ) : (
              <>
                <div className="space-y-2 mb-4">
                  {selections.map((sel) => (
                    <div
                      key={sel.matchId}
                      className="flex items-start justify-between rounded-lg bg-surface p-3"
                    >
                      <div className="flex-1">
                        <div className="text-xs text-text-muted">
                          {sel.match.homeTeam.name} vs {sel.match.awayTeam.name}
                        </div>
                        <div className="text-sm font-semibold text-text-primary">
                          {sel.betType}: {sel.selection}
                        </div>
                        <div className="text-xs font-bold text-primary">
                          @ {sel.odds.toFixed(2)}
                        </div>
                      </div>
                      <button
                        onClick={() => removeSelection(sel.matchId)}
                        className="ml-2 text-text-muted hover:text-danger"
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M4 4l8 8m0-8l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>

                {/* Stake */}
                <div className="mb-4">
                  <label className="mb-1 block text-xs font-semibold uppercase text-text-muted">
                    Stake
                  </label>
                  <div className="flex rounded-lg bg-surface">
                    <span className="flex items-center px-3 text-sm text-text-muted">$</span>
                    <input
                      type="number"
                      value={stake}
                      onChange={(e) => setStake(Number(e.target.value))}
                      className="w-full bg-transparent px-2 py-2.5 text-sm text-text-primary outline-none"
                      min="1"
                    />
                  </div>
                </div>

                {/* Quick stakes */}
                <div className="mb-4 flex gap-2">
                  {[5, 10, 25, 50, 100].map((amount) => (
                    <button
                      key={amount}
                      onClick={() => setStake(amount)}
                      className={`flex-1 rounded-lg py-1.5 text-xs font-medium transition-colors ${
                        stake === amount
                          ? "bg-primary text-black"
                          : "bg-surface text-text-secondary hover:bg-surface-lighter"
                      }`}
                    >
                      ${amount}
                    </button>
                  ))}
                </div>

                {/* Summary */}
                <div className="space-y-2 rounded-lg bg-surface p-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Selections</span>
                    <span className="font-medium text-text-primary">
                      {selections.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Total Odds</span>
                    <span className="font-bold text-primary">
                      {totalOdds.toFixed(2)}
                    </span>
                  </div>
                  <div className="border-t border-surface-lighter pt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-text-secondary">
                        Potential Return
                      </span>
                      <span className="text-lg font-bold text-success">
                        ${potentialReturn.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <button className="mt-4 w-full rounded-xl bg-primary py-3 text-sm font-bold text-black transition-colors hover:bg-primary-dark">
                  Place Bet
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
