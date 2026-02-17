export interface Team {
  name: string;
  logo: string;
  form: string[]; // W, D, L
}

export interface MatchPrediction {
  type: "1X2" | "BTTS" | "Over/Under";
  prediction: string;
  confidence: number; // 0-100
  odds: number;
}

export interface Match {
  id: string;
  league: string;
  leagueId: string;
  homeTeam: Team;
  awayTeam: Team;
  date: string;
  time: string;
  status: "upcoming" | "live" | "finished";
  score?: { home: number; away: number };
  predictions: MatchPrediction[];
  stats: MatchStats;
}

export interface MatchStats {
  homeWinPct: number;
  drawPct: number;
  awayWinPct: number;
  bttsYesPct: number;
  over25Pct: number;
  avgGoals: number;
  h2h: H2HRecord;
  homeForm: number; // points from last 5
  awayForm: number;
  corners: { home: number; away: number };
  cards: { home: number; away: number };
}

export interface H2HRecord {
  played: number;
  homeWins: number;
  draws: number;
  awayWins: number;
  avgGoals: number;
}

export interface League {
  id: string;
  name: string;
  country: string;
  flag: string;
  matchCount: number;
}

export interface AccaSelection {
  matchId: string;
  match: Match;
  betType: string;
  selection: string;
  odds: number;
}
