export interface Player {
  id: string;
  name: string;
  position: 'GK' | 'DEF' | 'MID' | 'FWD';
  overall: number;
  age: number;
  nationality: string;
  value: number;
  salary: number;
  stats: {
    pace: number;
    shooting: number;
    passing: number;
    dribbling: number;
    defending: number;
    physical: number;
  };
}

export interface Team {
  id: string;
  name: string;
  logo: string;
  budget: number;
  stadium: string;
  leagueId: string;
  players: Player[];
  formation: string;
  tactics: {
    style: 'Attacking' | 'Balanced' | 'Defensive';
    intensity: number;
  };
  kitColors: {
    primary: string;
    secondary: string;
  };
}

export interface League {
  id: string;
  name: string;
  country: string;
  teams: string[]; // Team IDs
}

export interface MatchResult {
  homeTeamId: string;
  awayTeamId: string;
  homeScore: number;
  awayScore: number;
  events: MatchEvent[];
}

export interface MatchEvent {
  minute: number;
  type: 'GOAL' | 'YELLOW_CARD' | 'RED_CARD' | 'SUBSTITUTION';
  playerId: string;
  teamId: string;
  description: string;
}

export interface GameState {
  userTeamId: string | null;
  currentDate: string;
  season: number;
  week: number;
  teams: Record<string, Team>;
  leagues: Record<string, League>;
  standings: Record<string, TeamStanding[]>;
}

export interface TeamStanding {
  teamId: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gf: number;
  ga: number;
  pts: number;
}
