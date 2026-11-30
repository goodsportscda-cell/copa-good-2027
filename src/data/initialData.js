export const ORGANIZER_PIN = '2027';

export const CATEGORIES = [
  '5ta Caballeros',
  '6ta Caballeros',
  '7ma Caballeros',
  '8va Caballeros',
  '6ta Damas',
  '7ma Damas',
  '8va Damas',
  'Mixto A',
  'Mixto B',
];

export const ZONES = ['Zona A', 'Zona B', 'Zona C'];

export const COURTS = ['Cancha 1', 'Cancha 2', 'Cancha 3'];

export const FECHAS = ['Fecha 1', 'Fecha 2', 'Fecha 3', 'Semifinales', 'Final'];

const createEmptyRoster = (teamNum) =>
  CATEGORIES.map((category, idx) => ({
    category,
    pair: `Jugador ${teamNum}A${idx + 1} - Jugador ${teamNum}B${idx + 1}`,
  }));

export const INITIAL_TEAMS = [
  { id: 'eq-1', name: 'Los Gladiadores', zone: 'Zona A', captain: 'Martín Gómez', sponsor: 'Agroservicios Carmen', logoUrl: '', roster: createEmptyRoster(1), photos: [] },
  { id: 'eq-2', name: 'La Banda del Pádel', zone: 'Zona A', captain: 'Lucas Fernández', sponsor: 'Pinturería Areco', logoUrl: '', roster: createEmptyRoster(2), photos: [] },
  { id: 'eq-3', name: 'Team Smash', zone: 'Zona A', captain: 'Sofía Pereyra', sponsor: 'Estudio Contable P&A', logoUrl: '', roster: createEmptyRoster(3), photos: [] },
  { id: 'eq-4', name: 'Pura Vibora', zone: 'Zona A', captain: 'Tomás Díaz', sponsor: 'Veterinaria El Campo', logoUrl: '', roster: createEmptyRoster(4), photos: [] },
  { id: 'eq-5', name: 'Good Legends', zone: 'Zona B', captain: 'Federico Rossi', sponsor: 'Good Sports Cantina', logoUrl: '', roster: createEmptyRoster(5), photos: [] },
  { id: 'eq-6', name: 'Deuce Club', zone: 'Zona B', captain: 'Valentina Sosa', sponsor: 'Café Central', logoUrl: '', roster: createEmptyRoster(6), photos: [] },
  { id: 'eq-7', name: 'Bandeja Letal', zone: 'Zona B', captain: 'Nicolás Vera', sponsor: 'Corralón del Norte', logoUrl: '', roster: createEmptyRoster(7), photos: [] },
  { id: 'eq-8', name: 'Los Rematadores', zone: 'Zona B', captain: 'Juan Cruz Morales', sponsor: 'Distribuidora Areco', logoUrl: '', roster: createEmptyRoster(8), photos: [] },
  { id: 'eq-9', name: 'Golden Point', zone: 'Zona C', captain: 'Camila Torres', sponsor: 'Farmacia del Pueblo', logoUrl: '', roster: createEmptyRoster(9), photos: [] },
  { id: 'eq-10', name: 'Saque y Red', zone: 'Zona C', captain: 'Matías Benítez', sponsor: 'Ferretería San Martín', logoUrl: '', roster: createEmptyRoster(10), photos: [] },
  { id: 'eq-11', name: 'Areco Padel Team', zone: 'Zona C', captain: 'Ignacio Silva', sponsor: 'Panadería La Espiga', logoUrl: '', roster: createEmptyRoster(11), photos: [] },
  { id: 'eq-12', name: 'Match Point 27', zone: 'Zona C', captain: 'Agustina Luna', sponsor: 'Gimnasio Fuerza', logoUrl: '', roster: createEmptyRoster(12), photos: [] },
];

export const createMatchesForSeries = (teamA, teamB) => {
  const turnos = [
    { turno: 'Turno 1', time: '18:30' },
    { turno: 'Turno 1', time: '18:30' },
    { turno: 'Turno 1', time: '18:30' },
    { turno: 'Turno 2', time: '19:45' },
    { turno: 'Turno 2', time: '19:45' },
    { turno: 'Turno 2', time: '19:45' },
    { turno: 'Turno 3', time: '21:00' },
    { turno: 'Turno 3', time: '21:00' },
    { turno: 'Turno 3', time: '21:00' },
  ];

  return CATEGORIES.map((category, idx) => {
    const pairA = teamA?.roster?.find((r) => r.category === category)?.pair || 'A confirmar';
    const pairB = teamB?.roster?.find((r) => r.category === category)?.pair || 'A confirmar';
    return {
      id: `m-${idx + 1}`,
      category,
      turno: turnos[idx].turno,
      time: turnos[idx].time,
      court: COURTS[idx % 3],
      pairA,
      pairB,
      sets: '',
      winner: null, // 'A' | 'B' | null
    };
  });
};

export const INITIAL_SERIES = [
  {
    id: 'ser-1',
    fecha: 'Fecha 1',
    zone: 'Zona A',
    isPlayoff: false,
    dayLabel: 'Jueves 07/01 · 18:30 hs',
    teamAId: 'eq-1',
    teamBId: 'eq-2',
    matches: createMatchesForSeries(INITIAL_TEAMS[0], INITIAL_TEAMS[1]).map((m, idx) => {
      if (idx === 0) return { ...m, sets: '6-3 / 6-4', winner: 'A' };
      if (idx === 1) return { ...m, sets: '4-6 / 6-3 / 10-7', winner: 'A' };
      if (idx === 2) return { ...m, sets: '3-6 / 5-7', winner: 'B' };
      if (idx === 3) return { ...m, sets: '6-2 / 6-4', winner: 'A' };
      return m;
    }),
  },
  {
    id: 'ser-2',
    fecha: 'Fecha 1',
    zone: 'Zona B',
    isPlayoff: false,
    dayLabel: 'Viernes 08/01 · 18:30 hs',
    teamAId: 'eq-5',
    teamBId: 'eq-6',
    matches: createMatchesForSeries(INITIAL_TEAMS[4], INITIAL_TEAMS[5]).map((m, idx) => {
      if (idx < 5) return { ...m, sets: '6-4 / 6-3', winner: 'A' };
      return m;
    }),
  },
  {
    id: 'ser-3',
    fecha: 'Fecha 1',
    zone: 'Zona C',
    isPlayoff: false,
    dayLabel: 'Sábado 09/01 · 18:30 hs',
    teamAId: 'eq-9',
    teamBId: 'eq-10',
    matches: createMatchesForSeries(INITIAL_TEAMS[8], INITIAL_TEAMS[9]),
  },
];

export const INITIAL_TOURNAMENT_DATA = {
  teams: INITIAL_TEAMS,
  series: INITIAL_SERIES,
  updatedAt: new Date().toISOString(),
};
