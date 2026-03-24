/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Users, 
  ShoppingBag, 
  Calendar, 
  Settings, 
  ChevronRight, 
  Play, 
  TrendingUp, 
  DollarSign,
  Shield,
  Zap,
  Target,
  ArrowLeft
} from 'lucide-react';
import { GameState, Team, Player, TeamStanding, MatchResult } from './types';
import { MOCK_TEAMS, MOCK_LEAGUES, MOCK_MARKET_PLAYERS } from './mockData';
import { simulateMatch } from './engine';

// --- Components ---

const Card = ({ children, className = "" }: { children: React.ReactNode, className?: string, key?: any }) => (
  <div className={`bg-white rounded-2xl p-5 shadow-sm border border-gray-100 ${className}`}>
    {children}
  </div>
);

const Button = ({ children, onClick, variant = 'primary', className = "", disabled = false }: any) => {
  const base = "px-6 py-3 rounded-xl font-semibold transition-all active:scale-95 flex items-center justify-center gap-2";
  const variants: any = {
    primary: "bg-black text-white hover:bg-gray-800",
    secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200",
    accent: "bg-green-500 text-white hover:bg-green-600",
    outline: "border-2 border-gray-200 text-gray-900 hover:border-black"
  };
  return (
    <button 
      disabled={disabled}
      onClick={onClick} 
      className={`${base} ${variants[variant]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {children}
    </button>
  );
};

const StatItem = ({ label, value, icon: Icon, color = "text-gray-500" }: any) => (
  <div className="flex items-center gap-3">
    <div className={`p-2 rounded-lg bg-gray-50 ${color}`}>
      <Icon size={18} />
    </div>
    <div>
      <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{label}</p>
      <p className="text-sm font-bold text-gray-900">{value}</p>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [screen, setScreen] = useState<'start' | 'dashboard' | 'squad' | 'market' | 'league' | 'match'>('start');
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<string>('Brazil');
  const [selectedLeagueId, setSelectedLeagueId] = useState<string>('br-s-a');
  const [lastMatch, setLastMatch] = useState<MatchResult | null>(null);

  // Initialize Game
  const startGame = (teamId: string) => {
    const initialStandings: Record<string, TeamStanding[]> = {};
    Object.values(MOCK_LEAGUES).forEach(league => {
      initialStandings[league.id] = league.teams.map(tid => ({
        teamId: tid,
        played: 0,
        won: 0,
        drawn: 0,
        lost: 0,
        gf: 0,
        ga: 0,
        pts: 0
      }));
    });

    setGameState({
      userTeamId: teamId,
      currentDate: '2024-08-01',
      season: 1,
      week: 1,
      teams: MOCK_TEAMS,
      leagues: MOCK_LEAGUES,
      standings: initialStandings
    });
    setScreen('dashboard');
  };

  const userTeam = gameState?.teams[gameState.userTeamId!];

  const handleNextMatch = () => {
    if (!gameState) return;
    
    const team = gameState.teams[gameState.userTeamId!];
    const leagueId = team.leagueId;
    const league = gameState.leagues[leagueId];
    const opponents = league.teams.filter(id => id !== gameState.userTeamId);
    const opponentId = opponents[Math.floor(Math.random() * opponents.length)];
    const opponent = gameState.teams[opponentId];

    const result = simulateMatch(userTeam!, opponent);
    setLastMatch(result);
    
    // Update Standings (Simplified)
    setGameState(prev => {
      if (!prev) return null;
      const newStandings = { ...prev.standings };
      const leagueStandings = [...newStandings[leagueId]];
      
      const homeIdx = leagueStandings.findIndex(s => s.teamId === result.homeTeamId);
      const awayIdx = leagueStandings.findIndex(s => s.teamId === result.awayTeamId);

      // Update Home
      leagueStandings[homeIdx] = {
        ...leagueStandings[homeIdx],
        played: leagueStandings[homeIdx].played + 1,
        gf: leagueStandings[homeIdx].gf + result.homeScore,
        ga: leagueStandings[homeIdx].ga + result.awayScore,
        won: leagueStandings[homeIdx].won + (result.homeScore > result.awayScore ? 1 : 0),
        lost: leagueStandings[homeIdx].lost + (result.homeScore < result.awayScore ? 1 : 0),
        drawn: leagueStandings[homeIdx].drawn + (result.homeScore === result.awayScore ? 1 : 0),
        pts: leagueStandings[homeIdx].pts + (result.homeScore > result.awayScore ? 3 : result.homeScore === result.awayScore ? 1 : 0)
      };

      // Update Away
      leagueStandings[awayIdx] = {
        ...leagueStandings[awayIdx],
        played: leagueStandings[awayIdx].played + 1,
        gf: leagueStandings[awayIdx].gf + result.awayScore,
        ga: leagueStandings[awayIdx].ga + result.homeScore,
        won: leagueStandings[awayIdx].won + (result.awayScore > result.homeScore ? 1 : 0),
        lost: leagueStandings[awayIdx].lost + (result.awayScore < result.homeScore ? 1 : 0),
        drawn: leagueStandings[awayIdx].drawn + (result.awayScore === result.homeScore ? 1 : 0),
        pts: leagueStandings[awayIdx].pts + (result.awayScore > result.homeScore ? 3 : result.awayScore === result.homeScore ? 1 : 0)
      };

      // Sort standings
      leagueStandings.sort((a, b) => b.pts - a.pts || (b.gf - b.ga) - (a.gf - a.ga));

      return {
        ...prev,
        week: prev.week + 1,
        standings: { ...newStandings, [leagueId]: leagueStandings }
      };
    });

    setScreen('match');
  };

  // --- Screens ---

  if (screen === 'start') {
    const countries = Array.from(new Set(Object.values(MOCK_LEAGUES).map(l => l.country)));
    const leaguesInCountry = Object.values(MOCK_LEAGUES).filter(l => l.country === selectedCountry);
    const teamsInLeague = Object.values(MOCK_TEAMS).filter(t => t.leagueId === selectedLeagueId);

    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl w-full text-center space-y-8"
        >
          <div className="space-y-2">
            <h1 className="text-5xl font-black tracking-tighter text-gray-900 italic uppercase">
              Super<span className="text-green-500">Kickoff</span>
            </h1>
            <p className="text-gray-500 font-medium">The Ultimate Football Manager</p>
          </div>

          <Card className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 space-y-2">
                <label className="text-xs font-black uppercase text-gray-400 text-left block">Country</label>
                <div className="flex gap-2 flex-wrap">
                  {countries.map(c => (
                    <button
                      key={c}
                      onClick={() => {
                        setSelectedCountry(c);
                        const firstLeague = Object.values(MOCK_LEAGUES).find(l => l.country === c);
                        if (firstLeague) setSelectedLeagueId(firstLeague.id);
                      }}
                      className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${
                        selectedCountry === c ? 'bg-black text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex-1 space-y-2">
                <label className="text-xs font-black uppercase text-gray-400 text-left block">League</label>
                <div className="flex gap-2 flex-wrap">
                  {leaguesInCountry.map(l => (
                    <button
                      key={l.id}
                      onClick={() => setSelectedLeagueId(l.id)}
                      className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${
                        selectedLeagueId === l.id ? 'bg-black text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {l.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-900">Choose Your Team</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-96 overflow-y-auto p-1">
                {teamsInLeague.map(team => (
                  <button
                    key={team.id}
                    onClick={() => setSelectedTeamId(team.id)}
                    className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-3 ${
                      selectedTeamId === team.id ? 'border-black bg-gray-50' : 'border-gray-100 hover:border-gray-300'
                    }`}
                  >
                    <div className="w-16 h-16 flex items-center justify-center">
                      <img 
                        src={team.logo} 
                        alt={team.name} 
                        className="max-w-full max-h-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-sm text-gray-900 leading-tight">{team.name}</p>
                      <div className="flex gap-1 justify-center mt-2">
                        <div className="w-3 h-3 rounded-full border border-gray-200" style={{ backgroundColor: team.kitColors.primary }}></div>
                        <div className="w-3 h-3 rounded-full border border-gray-200" style={{ backgroundColor: team.kitColors.secondary }}></div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <Button 
              className="w-full py-4 text-lg" 
              disabled={!selectedTeamId}
              onClick={() => selectedTeamId && startGame(selectedTeamId)}
            >
              Start Career
            </Button>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row">
      {/* Sidebar Navigation */}
      <nav className="w-full lg:w-64 bg-white border-r border-gray-100 p-4 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible sticky top-0 z-10">
        <div className="hidden lg:block mb-8 px-4">
          <h1 className="text-2xl font-black tracking-tighter italic uppercase">
            SK<span className="text-green-500">24</span>
          </h1>
        </div>
        
        {[
          { id: 'dashboard', icon: TrendingUp, label: 'Dashboard' },
          { id: 'squad', icon: Users, label: 'Squad' },
          { id: 'league', icon: Trophy, label: 'League' },
          { id: 'market', icon: ShoppingBag, label: 'Market' },
        ].map(item => (
          <button
            key={item.id}
            onClick={() => setScreen(item.id as any)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
              screen === item.id ? 'bg-black text-white' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}

        <div className="lg:mt-auto pt-4 border-t border-gray-100 hidden lg:block">
          <div className="px-4 py-2">
            <p className="text-xs font-bold text-gray-400 uppercase">Season {gameState?.season}</p>
            <p className="text-sm font-black text-gray-900">Week {gameState?.week}</p>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
        <AnimatePresence mode="wait">
          {screen === 'dashboard' && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto space-y-6"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-3xl font-black text-gray-900 tracking-tight">Welcome back, Coach</h2>
                  <p className="text-gray-500 font-medium">Managing {userTeam?.name}</p>
                </div>
                <div className="flex gap-4">
                  <StatItem label="Budget" value={`$${(userTeam?.budget || 0).toLocaleString()}`} icon={DollarSign} color="text-green-600" />
                  <StatItem label="Stadium" value={userTeam?.stadium} icon={Shield} color="text-blue-600" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="md:col-span-2 flex flex-col justify-between min-h-[200px] bg-gradient-to-br from-gray-900 to-black text-white border-none">
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Next Match</p>
                    <h3 className="text-2xl font-black">League Match • Week {gameState?.week}</h3>
                  </div>
                  <div className="flex items-center justify-between py-4">
                    <div className="text-center flex-1">
                      <div className="w-20 h-20 mx-auto mb-2 flex items-center justify-center">
                        <img 
                          src={userTeam?.logo} 
                          alt={userTeam?.name} 
                          className="max-w-full max-h-full object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <span className="font-bold text-sm uppercase">{userTeam?.name}</span>
                    </div>
                    <div className="px-4 text-gray-500 font-black italic">VS</div>
                    <div className="text-center flex-1">
                      <div className="w-20 h-20 mx-auto mb-2 flex items-center justify-center bg-white/10 rounded-full">
                        <Shield className="text-white/20" size={40} />
                      </div>
                      <span className="font-bold text-sm uppercase">Opponent</span>
                    </div>
                  </div>
                  <Button variant="accent" onClick={handleNextMatch} className="w-full">
                    Play Match <Play size={18} fill="currentColor" />
                  </Button>
                </Card>

                <Card className="space-y-4">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <Trophy size={18} className="text-yellow-500" /> Standings
                  </h3>
                  <div className="space-y-3">
                    {gameState?.standings['br-s-a'].slice(0, 5).map((s, i) => (
                      <div key={s.teamId} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <span className="w-4 text-gray-400 font-bold">{i + 1}</span>
                          <span className="font-semibold">{gameState.teams[s.teamId].name}</span>
                        </div>
                        <span className="font-black">{s.pts} pts</span>
                      </div>
                    ))}
                  </div>
                  <Button variant="secondary" onClick={() => setScreen('league')} className="w-full text-xs py-2">View Full Table</Button>
                </Card>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="space-y-4">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <Users size={18} className="text-blue-500" /> Key Players
                  </h3>
                  <div className="space-y-3">
                    {userTeam?.players.slice(0, 3).map(player => (
                      <div key={player.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                        <div>
                          <p className="font-bold text-gray-900">{player.name}</p>
                          <p className="text-xs text-gray-500">{player.position} • Age {player.age}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-black text-green-600">{player.overall}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="space-y-4">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <Zap size={18} className="text-orange-500" /> Team Training
                  </h3>
                  <p className="text-sm text-gray-500">Improve your squad's overall performance through intensive sessions.</p>
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="text-xs py-2" onClick={() => {
                      setGameState(prev => {
                        if (!prev) return null;
                        const team = prev.teams[prev.userTeamId!];
                        if (team.budget < 500000) return prev;
                        const newPlayers = team.players.map(p => ({
                          ...p,
                          overall: Math.min(99, p.overall + (Math.random() > 0.7 ? 1 : 0))
                        }));
                        return {
                          ...prev,
                          teams: {
                            ...prev.teams,
                            [prev.userTeamId!]: { ...team, budget: team.budget - 500000, players: newPlayers }
                          }
                        };
                      });
                    }}>
                      Physical ($500k)
                    </Button>
                    <Button variant="outline" className="text-xs py-2" onClick={() => {
                      setGameState(prev => {
                        if (!prev) return null;
                        const team = prev.teams[prev.userTeamId!];
                        if (team.budget < 750000) return prev;
                        const newPlayers = team.players.map(p => ({
                          ...p,
                          overall: Math.min(99, p.overall + (Math.random() > 0.5 ? 1 : 0))
                        }));
                        return {
                          ...prev,
                          teams: {
                            ...prev.teams,
                            [prev.userTeamId!]: { ...team, budget: team.budget - 750000, players: newPlayers }
                          }
                        };
                      });
                    }}>
                      Tactical ($750k)
                    </Button>
                  </div>
                </Card>

                <Card className="space-y-4">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <Shield size={18} className="text-orange-500" /> Team Tactics
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase mb-2">Style</p>
                      <div className="flex gap-2">
                        {['Defensive', 'Balanced', 'Attacking'].map(style => (
                          <button 
                            key={style}
                            onClick={() => {
                              setGameState(prev => {
                                if (!prev) return null;
                                return {
                                  ...prev,
                                  teams: {
                                    ...prev.teams,
                                    [prev.userTeamId!]: { 
                                      ...prev.teams[prev.userTeamId!], 
                                      tactics: { ...prev.teams[prev.userTeamId!].tactics, style: style as any } 
                                    }
                                  }
                                };
                              });
                            }}
                            className={`flex-1 py-2 rounded-lg text-xs font-bold border-2 transition-all ${
                              userTeam?.tactics.style === style ? 'border-black bg-black text-white' : 'border-gray-100 text-gray-500'
                            }`}
                          >
                            {style}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase mb-2">Intensity</p>
                      <input 
                        type="range" 
                        value={userTeam?.tactics.intensity}
                        onChange={(e) => {
                          const val = parseInt(e.target.value);
                          setGameState(prev => {
                            if (!prev) return null;
                            return {
                              ...prev,
                              teams: {
                                ...prev.teams,
                                [prev.userTeamId!]: { 
                                  ...prev.teams[prev.userTeamId!], 
                                  tactics: { ...prev.teams[prev.userTeamId!].tactics, intensity: val } 
                                }
                              }
                            };
                          });
                        }}
                        className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-black" 
                      />
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>
          )}

          {screen === 'squad' && (
            <motion.div 
              key="squad"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto space-y-6"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-black text-gray-900 tracking-tight">Squad Management</h2>
                <div className="bg-black text-white px-4 py-2 rounded-xl font-bold text-sm">
                  Formation: {userTeam?.formation}
                </div>
              </div>

              <Card className="overflow-hidden p-0">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-400 text-xs uppercase font-bold">
                    <tr>
                      <th className="px-6 py-4">Player</th>
                      <th className="px-6 py-4">Pos</th>
                      <th className="px-6 py-4">OVR</th>
                      <th className="px-6 py-4">Stats</th>
                      <th className="px-6 py-4">Age</th>
                      <th className="px-6 py-4">Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {userTeam?.players.map(player => (
                      <tr key={player.id} className="hover:bg-gray-50 transition-colors cursor-pointer">
                        <td className="px-6 py-4 font-bold text-gray-900">{player.name}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded text-[10px] font-black ${
                            player.position === 'FWD' ? 'bg-red-100 text-red-600' :
                            player.position === 'MID' ? 'bg-blue-100 text-blue-600' :
                            player.position === 'DEF' ? 'bg-green-100 text-green-600' :
                            'bg-yellow-100 text-yellow-600'
                          }`}>
                            {player.position}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-black text-lg">{player.overall}</td>
                        <td className="px-6 py-4">
                          <div className="flex gap-3 text-[9px] font-bold">
                            <div className="flex flex-col items-center"><span className="text-gray-400 uppercase">PAC</span><span className="text-gray-900">{Math.round(player.stats.pace)}</span></div>
                            <div className="flex flex-col items-center"><span className="text-gray-400 uppercase">SHO</span><span className="text-gray-900">{Math.round(player.stats.shooting)}</span></div>
                            <div className="flex flex-col items-center"><span className="text-gray-400 uppercase">PAS</span><span className="text-gray-900">{Math.round(player.stats.passing)}</span></div>
                            <div className="flex flex-col items-center"><span className="text-gray-400 uppercase">DRI</span><span className="text-gray-900">{Math.round(player.stats.dribbling)}</span></div>
                            <div className="flex flex-col items-center"><span className="text-gray-400 uppercase">DEF</span><span className="text-gray-900">{Math.round(player.stats.defending)}</span></div>
                            <div className="flex flex-col items-center"><span className="text-gray-400 uppercase">PHY</span><span className="text-gray-900">{Math.round(player.stats.physical)}</span></div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-500 font-medium">{player.age}</td>
                        <td className="px-6 py-4 font-bold text-green-600">${(player.value / 1000000).toFixed(1)}M</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </motion.div>
          )}

          {screen === 'league' && (
            <motion.div 
              key="league"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto space-y-6"
            >
              <h2 className="text-3xl font-black text-gray-900 tracking-tight">League Standings</h2>
              
              <Card className="overflow-hidden p-0">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-400 text-xs uppercase font-bold">
                    <tr>
                      <th className="px-6 py-4 w-16">#</th>
                      <th className="px-6 py-4">Team</th>
                      <th className="px-6 py-4 text-center">P</th>
                      <th className="px-6 py-4 text-center">W</th>
                      <th className="px-6 py-4 text-center">D</th>
                      <th className="px-6 py-4 text-center">L</th>
                      <th className="px-6 py-4 text-center">GD</th>
                      <th className="px-6 py-4 text-center">PTS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {gameState?.standings['br-s-a'].map((s, i) => (
                      <tr key={s.teamId} className={`${s.teamId === gameState.userTeamId ? 'bg-green-50' : ''} hover:bg-gray-50`}>
                        <td className="px-6 py-4 font-black text-gray-400">{i + 1}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 flex items-center justify-center">
                              <img 
                                src={gameState.teams[s.teamId].logo} 
                                alt={gameState.teams[s.teamId].name} 
                                className="max-w-full max-h-full object-contain"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <span className="font-bold text-gray-900">{gameState.teams[s.teamId].name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center font-medium">{s.played}</td>
                        <td className="px-6 py-4 text-center font-medium">{s.won}</td>
                        <td className="px-6 py-4 text-center font-medium">{s.drawn}</td>
                        <td className="px-6 py-4 text-center font-medium">{s.lost}</td>
                        <td className="px-6 py-4 text-center font-medium">{s.gf - s.ga}</td>
                        <td className="px-6 py-4 text-center font-black text-lg">{s.pts}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </motion.div>
          )}

          {screen === 'market' && (
            <motion.div 
              key="market"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto space-y-6"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-black text-gray-900 tracking-tight">Transfer Market</h2>
                <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-xl font-bold">
                  <DollarSign size={18} />
                  {(userTeam?.budget || 0).toLocaleString()}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MOCK_MARKET_PLAYERS.map((p) => (
                  <div key={p.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-xl font-black">
                        {p.overall}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{p.name}</p>
                        <p className="text-xs text-gray-500 font-bold uppercase">{p.position}</p>
                      </div>
                    </div>
                    <div className="text-right space-y-2">
                      <p className="font-black text-green-600">${(p.value / 1000000).toFixed(1)}M</p>
                      <button 
                        onClick={() => {
                          if (userTeam && userTeam.budget >= p.value) {
                            setGameState(prev => {
                              if (!prev) return null;
                              const team = prev.teams[prev.userTeamId!];
                              return {
                                ...prev,
                                teams: {
                                  ...prev.teams,
                                  [prev.userTeamId!]: { 
                                    ...team, 
                                    budget: team.budget - p.value,
                                    players: [...team.players, p]
                                  }
                                }
                              };
                            });
                            // alert(`${p.name} joined your squad!`); // Avoiding alert as per guidelines
                          } else {
                            // alert("Insufficient funds!");
                          }
                        }}
                        className="text-[10px] font-black uppercase tracking-widest bg-black text-white px-3 py-1 rounded-lg hover:bg-gray-800 transition-all"
                      >
                        Buy
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {screen === 'match' && lastMatch && (
            <motion.div 
              key="match"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto space-y-6 py-12"
            >
              <Card className="bg-gradient-to-br from-gray-900 to-black text-white border-none p-12 text-center space-y-8">
                <div className="space-y-2">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-[0.3em]">Full Time</p>
                  <h2 className="text-2xl font-black italic uppercase">League Match</h2>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex-1 space-y-4">
                    <div className="w-32 h-32 mx-auto flex items-center justify-center">
                      <img 
                        src={gameState?.teams[lastMatch.homeTeamId].logo} 
                        alt={gameState?.teams[lastMatch.homeTeamId].name} 
                        className="max-w-full max-h-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <span className="text-xl font-black uppercase tracking-tight">{gameState?.teams[lastMatch.homeTeamId].name}</span>
                  </div>
                  <div className="px-8">
                    <div className="text-7xl font-black italic flex items-center gap-4">
                      <span>{lastMatch.homeScore}</span>
                      <span className="text-3xl text-gray-600">-</span>
                      <span>{lastMatch.awayScore}</span>
                    </div>
                  </div>
                  <div className="flex-1 space-y-4">
                    <div className="w-32 h-32 mx-auto flex items-center justify-center">
                      <img 
                        src={gameState?.teams[lastMatch.awayTeamId].logo} 
                        alt={gameState?.teams[lastMatch.awayTeamId].name} 
                        className="max-w-full max-h-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <span className="text-xl font-black uppercase tracking-tight">{gameState?.teams[lastMatch.awayTeamId].name}</span>
                  </div>
                </div>

                <div className="space-y-2 pt-8 border-t border-white/10">
                  {lastMatch.events.map((event, i) => (
                    <div key={i} className="flex items-center justify-center gap-3 text-sm">
                      <span className="text-gray-500 font-bold">{event.minute}'</span>
                      <Target size={14} className="text-green-500" />
                      <span className="font-medium">{event.description}</span>
                    </div>
                  ))}
                  {lastMatch.events.length === 0 && (
                    <p className="text-gray-500 italic">No major events occurred.</p>
                  )}
                </div>

                <Button variant="accent" onClick={() => setScreen('dashboard')} className="w-full mt-8">
                  Continue Career <ArrowLeft size={18} className="rotate-180" />
                </Button>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
