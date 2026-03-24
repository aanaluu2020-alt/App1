import { Team, MatchResult, MatchEvent } from './types';

export const simulateMatch = (homeTeam: Team, awayTeam: Team): MatchResult => {
  const homeStrength = calculateTeamStrength(homeTeam) + 5; // Home advantage
  const awayStrength = calculateTeamStrength(awayTeam);

  const totalStrength = homeStrength + awayStrength;
  const homeWinProb = homeStrength / totalStrength;

  // Simple Poisson-like goal distribution
  const homeGoals = Math.floor(Math.random() * (homeStrength / 20) + (Math.random() > 0.5 ? 1 : 0));
  const awayGoals = Math.floor(Math.random() * (awayStrength / 20) + (Math.random() > 0.5 ? 0 : 0));

  const events: MatchEvent[] = [];

  // Generate some goal events
  for (let i = 0; i < homeGoals; i++) {
    const player = homeTeam.players[Math.floor(Math.random() * homeTeam.players.length)];
    events.push({
      minute: Math.floor(Math.random() * 90) + 1,
      type: 'GOAL',
      playerId: player.id,
      teamId: homeTeam.id,
      description: `Goal by ${player.name}!`
    });
  }

  for (let i = 0; i < awayGoals; i++) {
    const player = awayTeam.players[Math.floor(Math.random() * awayTeam.players.length)];
    events.push({
      minute: Math.floor(Math.random() * 90) + 1,
      type: 'GOAL',
      playerId: player.id,
      teamId: awayTeam.id,
      description: `Goal by ${player.name}!`
    });
  }

  return {
    homeTeamId: homeTeam.id,
    awayTeamId: awayTeam.id,
    homeScore: homeGoals,
    awayScore: awayGoals,
    events: events.sort((a, b) => a.minute - b.minute)
  };
};

const calculateTeamStrength = (team: Team): number => {
  const avgOverall = team.players.reduce((acc, p) => acc + p.overall, 0) / team.players.length;
  let multiplier = 1;
  if (team.tactics.style === 'Attacking') multiplier = 1.05;
  if (team.tactics.style === 'Defensive') multiplier = 0.95;
  return avgOverall * multiplier;
};
