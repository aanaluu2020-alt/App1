import { Team, Player, League } from './types';
import { getTeamPlayers } from './playerData';

export const MOCK_LEAGUES: Record<string, League> = {
  'br-s-a': {
    id: 'br-s-a',
    name: 'Brasileirão Série A',
    country: 'Brazil',
    teams: [
      'pal', 'gre', 'cam', 'fla', 'bot', 'rbb', 'flu', 'apr', 
      'int', 'for', 'spa', 'cui', 'cor', 'cru', 'vas', 'bah', 
      'vit', 'juv', 'ago', 'cri'
    ]
  },
  'en-pl': {
    id: 'en-pl',
    name: 'Premier League',
    country: 'England',
    teams: ['mci', 'ars', 'liv', 'che', 'mun', 'tot']
  },
  'es-ll': {
    id: 'es-ll',
    name: 'La Liga',
    country: 'Spain',
    teams: ['rma', 'bar', 'atm', 'gir', 'bil', 'rso']
  }
};

export const MOCK_TEAMS: Record<string, Team> = {
  'pal': {
    id: 'pal',
    name: 'Palmeiras',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/1/10/Palmeiras_logo.svg',
    budget: 60000000,
    stadium: 'Allianz Parque',
    leagueId: 'br-s-a',
    players: getTeamPlayers('pal'),
    formation: '4-2-3-1',
    tactics: { style: 'Balanced', intensity: 80 },
    kitColors: { primary: '#006437', secondary: '#ffffff' }
  },
  'gre': {
    id: 'gre',
    name: 'Grêmio',
    logo: 'https://upload.wikimedia.org/wikipedia/pt/d/d3/Gremio_logo.png',
    budget: 35000000,
    stadium: 'Arena do Grêmio',
    leagueId: 'br-s-a',
    players: getTeamPlayers('gre'),
    formation: '4-2-3-1',
    tactics: { style: 'Balanced', intensity: 75 },
    kitColors: { primary: '#0d80bf', secondary: '#ffffff' }
  },
  'cam': {
    id: 'cam',
    name: 'Atlético Mineiro',
    logo: 'https://upload.wikimedia.org/wikipedia/pt/e/e5/Clube_Atl%C3%A9tico_Mineiro_logo.png',
    budget: 45000000,
    stadium: 'Arena MRV',
    leagueId: 'br-s-a',
    players: getTeamPlayers('cam'),
    formation: '4-3-3',
    tactics: { style: 'Attacking', intensity: 85 },
    kitColors: { primary: '#000000', secondary: '#ffffff' }
  },
  'fla': {
    id: 'fla',
    name: 'Flamengo',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2e/Flamengo_brazilian_v_logo.svg',
    budget: 80000000,
    stadium: 'Maracanã',
    leagueId: 'br-s-a',
    players: getTeamPlayers('fla'),
    formation: '4-3-3',
    tactics: { style: 'Attacking', intensity: 90 },
    kitColors: { primary: '#c40000', secondary: '#000000' }
  },
  'bot': {
    id: 'bot',
    name: 'Botafogo',
    logo: 'https://upload.wikimedia.org/wikipedia/pt/d/d2/Botafogo_de_Futebol_e_Regatas_logo.png',
    budget: 40000000,
    stadium: 'Nilton Santos',
    leagueId: 'br-s-a',
    players: getTeamPlayers('bot'),
    formation: '4-2-3-1',
    tactics: { style: 'Attacking', intensity: 80 },
    kitColors: { primary: '#000000', secondary: '#ffffff' }
  },
  'rbb': {
    id: 'rbb',
    name: 'RB Bragantino',
    logo: 'https://upload.wikimedia.org/wikipedia/pt/9/9e/Red_Bull_Bragantino_logo.png',
    budget: 30000000,
    stadium: 'Nabi Abi Chedid',
    leagueId: 'br-s-a',
    players: getTeamPlayers('rbb'),
    formation: '4-3-3',
    tactics: { style: 'Attacking', intensity: 85 },
    kitColors: { primary: '#ffffff', secondary: '#e21437' }
  },
  'flu': {
    id: 'flu',
    name: 'Fluminense',
    logo: 'https://upload.wikimedia.org/wikipedia/pt/a/a3/Fluminense_FC_escudo.png',
    budget: 35000000,
    stadium: 'Maracanã',
    leagueId: 'br-s-a',
    players: getTeamPlayers('flu'),
    formation: '4-2-3-1',
    tactics: { style: 'Balanced', intensity: 70 },
    kitColors: { primary: '#800000', secondary: '#006400' }
  },
  'apr': {
    id: 'apr',
    name: 'Athletico-PR',
    logo: 'https://upload.wikimedia.org/wikipedia/pt/c/c7/Club_Athletico_Paranaense_2018.png',
    budget: 30000000,
    stadium: 'Ligga Arena',
    leagueId: 'br-s-a',
    players: getTeamPlayers('apr'),
    formation: '4-3-3',
    tactics: { style: 'Balanced', intensity: 75 },
    kitColors: { primary: '#000000', secondary: '#c40000' }
  },
  'int': {
    id: 'int',
    name: 'Internacional',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Escudo_do_Sport_Club_Internacional.svg',
    budget: 40000000,
    stadium: 'Beira-Rio',
    leagueId: 'br-s-a',
    players: getTeamPlayers('int'),
    formation: '4-4-2',
    tactics: { style: 'Balanced', intensity: 75 },
    kitColors: { primary: '#c40000', secondary: '#ffffff' }
  },
  'for': {
    id: 'for',
    name: 'Fortaleza',
    logo: 'https://upload.wikimedia.org/wikipedia/pt/4/41/Fortaleza_Esporte_Clube_logo.png',
    budget: 25000000,
    stadium: 'Castelão',
    leagueId: 'br-s-a',
    players: getTeamPlayers('for'),
    formation: '4-2-3-1',
    tactics: { style: 'Balanced', intensity: 70 },
    kitColors: { primary: '#003399', secondary: '#cc0000' }
  },
  'spa': {
    id: 'spa',
    name: 'São Paulo',
    logo: 'https://upload.wikimedia.org/wikipedia/pt/4/4b/Sao_Paulo_Futebol_Clube.png',
    budget: 45000000,
    stadium: 'Morumbis',
    leagueId: 'br-s-a',
    players: getTeamPlayers('spa'),
    formation: '4-2-3-1',
    tactics: { style: 'Balanced', intensity: 75 },
    kitColors: { primary: '#ffffff', secondary: '#cc0000' }
  },
  'cui': {
    id: 'cui',
    name: 'Cuiabá',
    logo: 'https://upload.wikimedia.org/wikipedia/pt/0/06/Cuiab%C3%A1_EC_2020.png',
    budget: 15000000,
    stadium: 'Arena Pantanal',
    leagueId: 'br-s-a',
    players: getTeamPlayers('cui'),
    formation: '4-3-3',
    tactics: { style: 'Defensive', intensity: 60 },
    kitColors: { primary: '#006437', secondary: '#fdb913' }
  },
  'cor': {
    id: 'cor',
    name: 'Corinthians',
    logo: 'https://upload.wikimedia.org/wikipedia/pt/b/b4/Corinthians_simbolo.png',
    budget: 50000000,
    stadium: 'Neo Química Arena',
    leagueId: 'br-s-a',
    players: getTeamPlayers('cor'),
    formation: '4-3-3',
    tactics: { style: 'Balanced', intensity: 80 },
    kitColors: { primary: '#ffffff', secondary: '#000000' }
  },
  'cru': {
    id: 'cru',
    name: 'Cruzeiro',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/b/bc/Cruzeiro_Esporte_Clube_%28logo%29.svg',
    budget: 35000000,
    stadium: 'Mineirão',
    leagueId: 'br-s-a',
    players: getTeamPlayers('cru'),
    formation: '4-3-3',
    tactics: { style: 'Balanced', intensity: 70 },
    kitColors: { primary: '#003399', secondary: '#ffffff' }
  },
  'vas': {
    id: 'vas',
    name: 'Vasco da Gama',
    logo: 'https://upload.wikimedia.org/wikipedia/pt/a/ac/CRVascoDaGama.png',
    budget: 30000000,
    stadium: 'São Januário',
    leagueId: 'br-s-a',
    players: getTeamPlayers('vas'),
    formation: '4-3-3',
    tactics: { style: 'Balanced', intensity: 75 },
    kitColors: { primary: '#000000', secondary: '#ffffff' }
  },
  'bah': {
    id: 'bah',
    name: 'Bahia',
    logo: 'https://upload.wikimedia.org/wikipedia/pt/e/e1/Esporte_Clube_Bahia_logo.png',
    budget: 40000000,
    stadium: 'Arena Fonte Nova',
    leagueId: 'br-s-a',
    players: getTeamPlayers('bah'),
    formation: '4-3-3',
    tactics: { style: 'Attacking', intensity: 80 },
    kitColors: { primary: '#003399', secondary: '#cc0000' }
  },
  'vit': {
    id: 'vit',
    name: 'Vitória',
    logo: 'https://upload.wikimedia.org/wikipedia/pt/c/c5/Esporte_Clube_Vit%C3%B3ria_logo.png',
    budget: 15000000,
    stadium: 'Barradão',
    leagueId: 'br-s-a',
    players: getTeamPlayers('vit'),
    formation: '4-3-3',
    tactics: { style: 'Balanced', intensity: 65 },
    kitColors: { primary: '#cc0000', secondary: '#000000' }
  },
  'juv': {
    id: 'juv',
    name: 'Juventude',
    logo: 'https://upload.wikimedia.org/wikipedia/pt/1/10/Esporte_Clube_Juventude_logo.png',
    budget: 12000000,
    stadium: 'Alfredo Jaconi',
    leagueId: 'br-s-a',
    players: getTeamPlayers('juv'),
    formation: '4-4-2',
    tactics: { style: 'Defensive', intensity: 60 },
    kitColors: { primary: '#006437', secondary: '#ffffff' }
  },
  'ago': {
    id: 'ago',
    name: 'Atlético-GO',
    logo: 'https://upload.wikimedia.org/wikipedia/pt/c/c7/Atl%C3%A9tico_Clube_Goianiense_logo.png',
    budget: 12000000,
    stadium: 'Antônio Accioly',
    leagueId: 'br-s-a',
    players: getTeamPlayers('ago'),
    formation: '4-3-3',
    tactics: { style: 'Balanced', intensity: 65 },
    kitColors: { primary: '#cc0000', secondary: '#000000' }
  },
  'cri': {
    id: 'cri',
    name: 'Criciúma',
    logo: 'https://upload.wikimedia.org/wikipedia/pt/5/5f/Crici%C3%BAma_Esporte_Clube_logo.png',
    budget: 10000000,
    stadium: 'Heriberto Hülse',
    leagueId: 'br-s-a',
    players: getTeamPlayers('cri'),
    formation: '4-4-2',
    tactics: { style: 'Defensive', intensity: 60 },
    kitColors: { primary: '#fdb913', secondary: '#000000' }
  },
  'mci': {
    id: 'mci',
    name: 'Manchester City',
    logo: 'https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg',
    budget: 200000000,
    stadium: 'Etihad Stadium',
    leagueId: 'en-pl',
    players: [], // Will be generated or empty for now
    formation: '4-3-3',
    tactics: { style: 'Attacking', intensity: 95 },
    kitColors: { primary: '#6caee0', secondary: '#ffffff' }
  },
  'ars': {
    id: 'ars',
    name: 'Arsenal',
    logo: 'https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg',
    budget: 150000000,
    stadium: 'Emirates Stadium',
    leagueId: 'en-pl',
    players: [],
    formation: '4-3-3',
    tactics: { style: 'Attacking', intensity: 90 },
    kitColors: { primary: '#ef0107', secondary: '#ffffff' }
  },
  'liv': {
    id: 'liv',
    name: 'Liverpool',
    logo: 'https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg',
    budget: 140000000,
    stadium: 'Anfield',
    leagueId: 'en-pl',
    players: [],
    formation: '4-3-3',
    tactics: { style: 'Attacking', intensity: 95 },
    kitColors: { primary: '#c8102e', secondary: '#ffffff' }
  },
  'rma': {
    id: 'rma',
    name: 'Real Madrid',
    logo: 'https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg',
    budget: 250000000,
    stadium: 'Santiago Bernabéu',
    leagueId: 'es-ll',
    players: [],
    formation: '4-3-3',
    tactics: { style: 'Attacking', intensity: 90 },
    kitColors: { primary: '#ffffff', secondary: '#f0c000' }
  },
  'bar': {
    id: 'bar',
    name: 'Barcelona',
    logo: 'https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_ (crest).svg',
    budget: 100000000,
    stadium: 'Camp Nou',
    leagueId: 'es-ll',
    players: [],
    formation: '4-3-3',
    tactics: { style: 'Attacking', intensity: 85 },
    kitColors: { primary: '#a50044', secondary: '#004d98' }
  }
};

export const MOCK_MARKET_PLAYERS: Player[] = [
  {
    id: 'm1',
    name: 'Vinícius Júnior',
    position: 'FWD',
    overall: 91,
    age: 23,
    nationality: 'Brazil',
    value: 150000000,
    salary: 500000,
    stats: { pace: 95, shooting: 85, passing: 82, dribbling: 93, defending: 35, physical: 75 }
  },
  {
    id: 'm2',
    name: 'Rodrygo',
    position: 'FWD',
    overall: 88,
    age: 23,
    nationality: 'Brazil',
    value: 100000000,
    salary: 350000,
    stats: { pace: 90, shooting: 84, passing: 80, dribbling: 89, defending: 30, physical: 70 }
  },
  {
    id: 'm3',
    name: 'Endrick',
    position: 'FWD',
    overall: 80,
    age: 17,
    nationality: 'Brazil',
    value: 60000000,
    salary: 100000,
    stats: { pace: 88, shooting: 82, passing: 70, dribbling: 84, defending: 25, physical: 80 }
  },
  {
    id: 'm4',
    name: 'Neymar Jr',
    position: 'FWD',
    overall: 89,
    age: 32,
    nationality: 'Brazil',
    value: 45000000,
    salary: 800000,
    stats: { pace: 85, shooting: 88, passing: 90, dribbling: 94, defending: 30, physical: 65 }
  },
  {
    id: 'm5',
    name: 'Alisson',
    position: 'GK',
    overall: 89,
    age: 31,
    nationality: 'Brazil',
    value: 60000000,
    salary: 250000,
    stats: { pace: 50, shooting: 30, passing: 85, dribbling: 50, defending: 89, physical: 80 }
  },
  {
    id: 'm6',
    name: 'Éder Militão',
    position: 'DEF',
    overall: 87,
    age: 26,
    nationality: 'Brazil',
    value: 75000000,
    salary: 200000,
    stats: { pace: 85, shooting: 50, passing: 75, dribbling: 70, defending: 87, physical: 85 }
  },
  {
    id: 'm7',
    name: 'Bruno Guimarães',
    position: 'MID',
    overall: 86,
    age: 26,
    nationality: 'Brazil',
    value: 85000000,
    salary: 180000,
    stats: { pace: 75, shooting: 75, passing: 86, dribbling: 84, defending: 80, physical: 82 }
  },
  {
    id: 'm8',
    name: 'Lucas Paquetá',
    position: 'MID',
    overall: 85,
    age: 26,
    nationality: 'Brazil',
    value: 70000000,
    salary: 160000,
    stats: { pace: 78, shooting: 80, passing: 85, dribbling: 87, defending: 70, physical: 78 }
  }
];
