export const ORGANIZER_PIN = '2027';

export const CATEGORIES = [
  '8va Damas',
  '7ma Damas',
  '6ta Damas',
  'Suma 9 Damas',
  '8va Caballeros',
  '7ma Caballeros',
  '6ta Caballeros',
  '5ta Caballeros',
  'Suma 7 Caballeros',
];

export const ZONES = ['Zona A', 'Zona B', 'Zona C'];

export const COURTS = ['Cancha 1', 'Cancha 2', 'Cancha 3'];

export const FECHAS = ['Fecha 1', 'Fecha 2', 'Fecha 3', 'Semifinales', 'Final'];

export const INITIAL_TEAMS = Array.from({ length: 12 }, (_, idx) => {
  const num = idx + 1;
  const zoneIndex = Math.floor(idx / 4);
  return {
    id: `eq-${num}`,
    name: `Equipo ${num}`,
    zone: ZONES[zoneIndex] || 'Zona A',
    captain: '',
    sponsor: '',
    logoUrl: null,
    roster: [],
    photos: [],
  };
});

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
    dayLabel: 'A confirmar',
    teamAId: 'eq-1',
    teamBId: 'eq-2',
    matches: createMatchesForSeries(INITIAL_TEAMS[0], INITIAL_TEAMS[1]),
  },
  {
    id: 'ser-2',
    fecha: 'Fecha 1',
    zone: 'Zona B',
    isPlayoff: false,
    dayLabel: 'A confirmar',
    teamAId: 'eq-5',
    teamBId: 'eq-6',
    matches: createMatchesForSeries(INITIAL_TEAMS[4], INITIAL_TEAMS[5]),
  },
  {
    id: 'ser-3',
    fecha: 'Fecha 1',
    zone: 'Zona C',
    isPlayoff: false,
    dayLabel: 'A confirmar',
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
