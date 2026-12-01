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

export const ZONES = ['Zona A', 'Zona B', 'Zona C', 'Zona D'];

export const COURTS = [
  'Cancha 1',
  'Cancha 2',
  'Cancha 3',
  'Cancha 4',
  'Cancha 5',
  'Cancha 6',
];

export const FECHAS = [
  'Fecha 1',
  'Fecha 2',
  'Fecha 3',
  '4tos de Final',
  'Semifinales',
  'Final',
];

export const INITIAL_TEAMS = Array.from({ length: 12 }, (_, idx) => {
  const num = idx + 1;
  const zoneIndex = Math.floor(idx / 3);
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
    dateLabel: 'Jueves 07/01/2027',
    dayLabel: '18:30 hs',
    teamAId: 'eq-1',
    teamBId: 'eq-2',
    matches: createMatchesForSeries(INITIAL_TEAMS[0], INITIAL_TEAMS[1]),
  },
  {
    id: 'ser-2',
    fecha: 'Fecha 1',
    zone: 'Zona B',
    isPlayoff: false,
    dateLabel: 'Viernes 08/01/2027',
    dayLabel: '18:30 hs',
    teamAId: 'eq-4',
    teamBId: 'eq-5',
    matches: createMatchesForSeries(INITIAL_TEAMS[3], INITIAL_TEAMS[4]),
  },
  {
    id: 'ser-3',
    fecha: 'Fecha 1',
    zone: 'Zona C',
    isPlayoff: false,
    dateLabel: 'Sábado 09/01/2027',
    dayLabel: '18:30 hs',
    teamAId: 'eq-7',
    teamBId: 'eq-8',
    matches: createMatchesForSeries(INITIAL_TEAMS[6], INITIAL_TEAMS[7]),
  },
  {
    id: 'ser-4',
    fecha: 'Fecha 1',
    zone: 'Zona D',
    isPlayoff: false,
    dateLabel: 'Domingo 10/01/2027',
    dayLabel: '18:30 hs',
    teamAId: 'eq-10',
    teamBId: 'eq-11',
    matches: createMatchesForSeries(INITIAL_TEAMS[9], INITIAL_TEAMS[10]),
  },
];

export const INITIAL_TOURNAMENT_DATA = {
  teams: INITIAL_TEAMS,
  series: INITIAL_SERIES,
  updatedAt: new Date().toISOString(),
};
