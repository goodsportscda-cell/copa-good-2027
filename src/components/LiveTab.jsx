import React, { useState, useMemo } from 'react';
import {
  Trophy,
  ChevronDown,
  ChevronUp,
  Clock,
  MapPin,
  Plus,
  Trash2,
  CheckCircle2,
  Flame,
} from 'lucide-react';
import TeamAvatar from './TeamAvatar';
import { FECHAS, ZONES, COURTS, createMatchesForSeries } from '../data/initialData';
import { getSeriesScore, computeZoneStandings } from '../utils/standings';

export default function LiveTab({ teams, series, isOrganizer, onUpdateSeries }) {
  const [selectedView, setSelectedView] = useState('Fecha 1');
  const [expandedSeriesId, setExpandedSeriesId] = useState(series[0]?.id || null);
  const [showNewSeriesForm, setShowNewSeriesForm] = useState(false);

  const [newZone, setNewZone] = useState('Zona A');
  const [newIsPlayoff, setNewIsPlayoff] = useState(false);
  const [newDayLabel, setNewDayLabel] = useState('Sábado 16/01 · 18:30 hs');
  const [newTeamAId, setNewTeamAId] = useState(teams[0]?.id || '');
  const [newTeamBId, setNewTeamBId] = useState(teams[1]?.id || '');

  const teamsMap = useMemo(() => {
    const map = {};
    for (const t of teams) map[t.id] = t;
    return map;
  }, [teams]);

  const standings = useMemo(() => computeZoneStandings(teams, series), [teams, series]);

  const filteredSeries = useMemo(
    () => series.filter((s) => s.fecha === selectedView),
    [series, selectedView]
  );

  const handleToggleWinner = (seriesId, matchId, winnerSide) => {
    if (!isOrganizer) return;
    const nextSeries = series.map((s) => {
      if (s.id !== seriesId) return s;
      return {
        ...s,
        matches: s.matches.map((m) => {
          if (m.id !== matchId) return m;
          return {
            ...m,
            winner: m.winner === winnerSide ? null : winnerSide,
          };
        }),
      };
    });
    onUpdateSeries(nextSeries);
  };

  const handleMatchFieldChange = (seriesId, matchId, field, value) => {
    if (!isOrganizer) return;
    const nextSeries = series.map((s) => {
      if (s.id !== seriesId) return s;
      return {
        ...s,
        matches: s.matches.map((m) => (m.id === matchId ? { ...m, [field]: value } : m)),
      };
    });
    onUpdateSeries(nextSeries);
  };

  const handleCreateSeries = (e) => {
    e.preventDefault();
    if (!newTeamAId || !newTeamBId || newTeamAId === newTeamBId) return;
    const teamA = teamsMap[newTeamAId];
    const teamB = teamsMap[newTeamBId];
    const created = {
      id: `ser-${Date.now()}`,
      fecha: selectedView === 'Posiciones Zonas' ? 'Fecha 1' : selectedView,
      zone: newIsPlayoff ? 'Playoffs' : newZone,
      isPlayoff: newIsPlayoff,
      dayLabel: newDayLabel.trim() || 'A confirmar',
      teamAId: newTeamAId,
      teamBId: newTeamBId,
      matches: createMatchesForSeries(teamA, teamB),
    };
    onUpdateSeries([...series, created]);
    setExpandedSeriesId(created.id);
    setShowNewSeriesForm(false);
  };

  const handleDeleteSeries = (seriesId) => {
    if (!isOrganizer) return;
    if (!window.confirm('¿Eliminar este cruce completo?')) return;
    onUpdateSeries(series.filter((s) => s.id !== seriesId));
  };

  const navOptions = [...FECHAS, 'Posiciones Zonas'];

  return (
    <div className="space-y-4">
      {/* Horizontal Date & Standings Selector */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
        {navOptions.map((option) => {
          const active = selectedView === option;
          const isStandings = option === 'Posiciones Zonas';
          return (
            <button
              key={option}
              onClick={() => setSelectedView(option)}
              className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-extrabold tracking-wide transition flex items-center gap-1.5 border ${
                active
                  ? isStandings
                    ? 'bg-[#FACC15] text-[#050505] border-[#FACC15] shadow-lg shadow-[#FACC15]/20'
                    : 'bg-[#EF4444] text-white border-[#EF4444] shadow-lg shadow-[#EF4444]/25'
                  : 'bg-[#121212] text-neutral-300 border-[#262626] hover:border-neutral-600'
              }`}
            >
              {isStandings && <Trophy className="w-3.5 h-3.5" />}
              {option}
            </button>
          );
        })}
      </div>

      {/* Standings View */}
      {selectedView === 'Posiciones Zonas' ? (
        <div className="space-y-4">
          {ZONES.map((zone) => {
            const rows = standings[zone] || [];
            return (
              <div
                key={zone}
                className="bg-[#121212] border border-[#262626] rounded-2xl overflow-hidden shadow-lg"
              >
                <div className="px-4 py-3 bg-[#1A1A1A] border-b border-[#262626] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
                    <h3 className="text-sm font-black uppercase tracking-wider text-white">
                      {zone}
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold text-neutral-400">
                    2 pts por serie ganada
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 border-b border-[#262626]">
                        <th className="py-2.5 pl-3 pr-1 w-7">#</th>
                        <th className="py-2.5 px-2">Equipo</th>
                        <th className="py-2.5 px-1.5 text-center">PJ</th>
                        <th className="py-2.5 px-1.5 text-center">PG</th>
                        <th className="py-2.5 px-1.5 text-center">PP</th>
                        <th className="py-2.5 px-1.5 text-center">CF</th>
                        <th className="py-2.5 px-1.5 text-center">CC</th>
                        <th className="py-2.5 px-1.5 text-center">Dif</th>
                        <th className="py-2.5 pl-1.5 pr-3 text-right text-[#FACC15]">Pts</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#262626]/70 text-xs">
                      {rows.map((row, idx) => {
                        const isTopTwo = idx < 2;
                        return (
                          <tr
                            key={row.team.id}
                            className={isTopTwo ? 'bg-[#FACC15]/[0.04]' : ''}
                          >
                            <td className="py-2.5 pl-3 pr-1 font-black text-neutral-400">
                              <span
                                className={`inline-flex items-center justify-center w-5 h-5 rounded-md text-[11px] ${
                                  idx === 0
                                    ? 'bg-[#FACC15]/20 text-[#FACC15]'
                                    : idx === 1
                                    ? 'bg-[#EF4444]/20 text-[#EF4444]'
                                    : 'text-neutral-500'
                                }`}
                              >
                                {idx + 1}
                              </span>
                            </td>
                            <td className="py-2.5 px-2">
                              <div className="flex items-center gap-2 min-w-[130px]">
                                <TeamAvatar team={row.team} size="sm" />
                                <span className="font-bold text-neutral-100 truncate max-w-[130px]">
                                  {row.team.name}
                                </span>
                              </div>
                            </td>
                            <td className="py-2.5 px-1.5 text-center text-neutral-300 font-medium">{row.pj}</td>
                            <td className="py-2.5 px-1.5 text-center text-[#FACC15] font-semibold">{row.pg}</td>
                            <td className="py-2.5 px-1.5 text-center text-[#EF4444] font-medium">{row.pp}</td>
                            <td className="py-2.5 px-1.5 text-center text-neutral-300">{row.cf}</td>
                            <td className="py-2.5 px-1.5 text-center text-neutral-400">{row.cc}</td>
                            <td className="py-2.5 px-1.5 text-center font-semibold text-neutral-200">
                              {row.dif > 0 ? `+${row.dif}` : row.dif}
                            </td>
                            <td className="py-2.5 pl-1.5 pr-3 text-right font-black text-sm text-[#FACC15]">
                              {row.pts}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Live / Fecha Matchups View */
        <div className="space-y-4">
          {isOrganizer && (
            <div>
              {!showNewSeriesForm ? (
                <button
                  onClick={() => setShowNewSeriesForm(true)}
                  className="w-full py-2.5 px-4 rounded-2xl border border-dashed border-[#EF4444]/55 bg-[#EF4444]/10 text-[#EF4444] text-xs font-extrabold flex items-center justify-center gap-2 hover:bg-[#EF4444]/15 transition"
                >
                  <Plus className="w-4 h-4" />
                  Agregar Cruce en {selectedView}
                </button>
              ) : (
                <form
                  onSubmit={handleCreateSeries}
                  className="bg-[#121212] border border-[#EF4444]/45 rounded-2xl p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-black uppercase tracking-wider text-[#EF4444]">
                      Nuevo Cruce · {selectedView}
                    </h4>
                    <button
                      type="button"
                      onClick={() => setShowNewSeriesForm(false)}
                      className="text-xs text-neutral-400 hover:text-white"
                    >
                      Cancelar
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">
                        Equipo A
                      </label>
                      <select
                        value={newTeamAId}
                        onChange={(e) => setNewTeamAId(e.target.value)}
                        className="w-full bg-[#0A0A0A] border border-[#262626] rounded-xl px-2.5 py-2 text-xs text-white"
                      >
                        {teams.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.name} ({t.zone})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">
                        Equipo B
                      </label>
                      <select
                        value={newTeamBId}
                        onChange={(e) => setNewTeamBId(e.target.value)}
                        className="w-full bg-[#0A0A0A] border border-[#262626] rounded-xl px-2.5 py-2 text-xs text-white"
                      >
                        {teams.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.name} ({t.zone})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">
                        Zona / Instancia
                      </label>
                      <select
                        value={newIsPlayoff ? 'Playoffs' : newZone}
                        onChange={(e) => {
                          if (e.target.value === 'Playoffs') {
                            setNewIsPlayoff(true);
                          } else {
                            setNewIsPlayoff(false);
                            setNewZone(e.target.value);
                          }
                        }}
                        className="w-full bg-[#0A0A0A] border border-[#262626] rounded-xl px-2.5 py-2 text-xs text-white"
                      >
                        {ZONES.map((z) => (
                          <option key={z} value={z}>
                            {z}
                          </option>
                        ))}
                        <option value="Playoffs">Playoffs</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-neutral-400 mb-1">
                        Día y Hora
                      </label>
                      <input
                        type="text"
                        value={newDayLabel}
                        onChange={(e) => setNewDayLabel(e.target.value)}
                        className="w-full bg-[#0A0A0A] border border-[#262626] rounded-xl px-2.5 py-2 text-xs text-white"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-[#FACC15] text-[#050505] font-extrabold text-xs"
                  >
                    Crear Cruce (9 Categorías)
                  </button>
                </form>
              )}
            </div>
          )}

          {filteredSeries.length === 0 ? (
            <div className="bg-[#121212] border border-[#262626] rounded-2xl p-8 text-center">
              <Flame className="w-8 h-8 text-neutral-600 mx-auto mb-2" />
              <p className="text-sm font-bold text-neutral-300">
                Todavía no hay cruces cargados para {selectedView}
              </p>
              <p className="text-xs text-neutral-500 mt-1">
                {isOrganizer
                  ? 'Usá el botón superior para agregar un cruce.'
                  : 'El organizador publicará los cruces próximamente.'}
              </p>
            </div>
          ) : (
            filteredSeries.map((s) => {
              const teamA = teamsMap[s.teamAId] || { name: 'Equipo A' };
              const teamB = teamsMap[s.teamBId] || { name: 'Equipo B' };
              const { scoreA, scoreB, isDefined } = getSeriesScore(s);
              const isExpanded = expandedSeriesId === s.id;
              const pctA = Math.min(100, (scoreA / 5) * 100);
              const pctB = Math.min(100, (scoreB / 5) * 100);

              return (
                <div
                  key={s.id}
                  className={`bg-[#121212] rounded-3xl border transition overflow-hidden shadow-xl ${
                    isDefined ? 'border-[#FACC15]/60' : 'border-[#262626]'
                  }`}
                >
                  {/* Series Header Card */}
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#1A1A1A] text-[#EF4444] border border-[#EF4444]/35">
                          {s.isPlayoff ? 'Playoffs' : s.zone}
                        </span>
                        <span className="text-[11px] font-medium text-neutral-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {s.dayLabel}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {isDefined && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#FACC15]/20 text-[#FACC15] border border-[#FACC15]/45 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            SERIE DEFINIDA
                          </span>
                        )}
                        {isOrganizer && (
                          <button
                            onClick={() => handleDeleteSeries(s.id)}
                            className="p-1.5 rounded-lg text-neutral-500 hover:text-[#EF4444] hover:bg-[#EF4444]/10 transition"
                            title="Eliminar cruce"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Teams & Giant Global Score */}
                    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                      <div className="flex flex-col items-center text-center gap-1.5">
                        <TeamAvatar team={teamA} size="lg" />
                        <span className="text-xs sm:text-sm font-extrabold text-white leading-tight line-clamp-2">
                          {teamA.name}
                        </span>
                      </div>

                      <div className="flex flex-col items-center px-2">
                        <div className="flex items-center gap-2 bg-[#0A0A0A] border border-[#262626] rounded-2xl px-4 py-2 shadow-inner">
                          <span
                            className={`text-3xl sm:text-4xl font-black tabular-nums ${
                              scoreA >= 5 ? 'text-[#FACC15]' : 'text-white'
                            }`}
                          >
                            {scoreA}
                          </span>
                          <span className="text-neutral-600 font-black text-xl">-</span>
                          <span
                            className={`text-3xl sm:text-4xl font-black tabular-nums ${
                              scoreB >= 5 ? 'text-[#FACC15]' : 'text-white'
                            }`}
                          >
                            {scoreB}
                          </span>
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mt-1.5">
                          Meta: 5 pts
                        </span>
                      </div>

                      <div className="flex flex-col items-center text-center gap-1.5">
                        <TeamAvatar team={teamB} size="lg" />
                        <span className="text-xs sm:text-sm font-extrabold text-white leading-tight line-clamp-2">
                          {teamB.name}
                        </span>
                      </div>
                    </div>

                    {/* Dual Progress Bar to 5 Points */}
                    <div className="mt-4 grid grid-cols-2 gap-2 items-center">
                      <div className="h-2 bg-[#0A0A0A] rounded-full overflow-hidden flex justify-end border border-[#262626]">
                        <div
                          className={`h-full transition-all duration-300 ${
                            scoreA >= 5 ? 'bg-[#FACC15]' : 'bg-[#EF4444]'
                          }`}
                          style={{ width: `${pctA}%` }}
                        />
                      </div>
                      <div className="h-2 bg-[#0A0A0A] rounded-full overflow-hidden flex justify-start border border-[#262626]">
                        <div
                          className={`h-full transition-all duration-300 ${
                            scoreB >= 5 ? 'bg-[#FACC15]' : 'bg-[#EF4444]'
                          }`}
                          style={{ width: `${pctB}%` }}
                        />
                      </div>
                    </div>

                    <button
                      onClick={() => setExpandedSeriesId(isExpanded ? null : s.id)}
                      className="mt-3 w-full py-2 rounded-xl bg-[#1A1A1A] hover:bg-neutral-800 border border-[#262626] text-xs font-bold text-neutral-200 flex items-center justify-center gap-1.5 transition"
                    >
                      {isExpanded ? (
                        <>
                          Ocultar las 9 categorías <ChevronUp className="w-4 h-4 text-[#FACC15]" />
                        </>
                      ) : (
                        <>
                          Ver las 9 categorías ({scoreA + scoreB}/9 jugados){' '}
                          <ChevronDown className="w-4 h-4 text-[#FACC15]" />
                        </>
                      )}
                    </button>
                  </div>

                  {/* 9 Matches List */}
                  {isExpanded && (
                    <div className="border-t border-[#262626] bg-[#0A0A0A]/80 p-3 space-y-2.5">
                      {s.matches.map((match) => (
                        <div
                          key={match.id}
                          className={`rounded-2xl p-3 border transition ${
                            match.winner
                              ? 'bg-[#121212] border-neutral-700'
                              : 'bg-[#121212]/80 border-[#262626]'
                          }`}
                        >
                          {/* Top Metadata Row */}
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-xs font-black text-[#EF4444]">
                              {match.category}
                            </span>
                            <div className="flex items-center gap-2 text-[10px] font-semibold text-neutral-400">
                              <span>{match.turno}</span>
                              <span>·</span>
                              <span>{match.time} hs</span>
                              <span>·</span>
                              <span className="inline-flex items-center gap-0.5 text-neutral-300">
                                <MapPin className="w-3 h-3 text-[#FACC15]" />
                                {match.court}
                              </span>
                            </div>
                          </div>

                          {/* Pairs & Sets */}
                          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-xs">
                            <div
                              className={`p-2 rounded-xl border ${
                                match.winner === 'A'
                                  ? 'bg-[#EF4444]/15 border-[#EF4444]/50 text-white font-bold'
                                  : 'bg-[#1A1A1A] border-[#262626] text-neutral-300'
                              }`}
                            >
                              <p className="leading-snug break-words">{match.pairA}</p>
                            </div>

                            <div className="text-center px-1 min-w-[68px]">
                              {match.sets ? (
                                <span className="inline-block px-2 py-1 rounded-lg bg-[#1A1A1A] border border-[#262626] text-[11px] font-black text-[#FACC15] tracking-tight">
                                  {match.sets}
                                </span>
                              ) : (
                                <span className="text-[10px] font-bold uppercase text-neutral-500">
                                  VS
                                </span>
                              )}
                            </div>

                            <div
                              className={`p-2 rounded-xl border text-right ${
                                match.winner === 'B'
                                  ? 'bg-[#FACC15]/15 border-[#FACC15]/50 text-white font-bold'
                                  : 'bg-[#1A1A1A] border-[#262626] text-neutral-300'
                              }`}
                            >
                              <p className="leading-snug break-words">{match.pairB}</p>
                            </div>
                          </div>

                          {/* Organizer Quick Controls */}
                          {isOrganizer && (
                            <div className="mt-3 pt-2.5 border-t border-[#262626] space-y-2">
                              <div className="grid grid-cols-2 gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleToggleWinner(s.id, match.id, 'A')}
                                  className={`py-2 px-2 rounded-xl text-[11px] font-extrabold transition border ${
                                    match.winner === 'A'
                                      ? 'bg-[#EF4444] text-white border-[#EF4444]'
                                      : 'bg-[#1A1A1A] text-neutral-200 border-[#262626] hover:border-[#EF4444]/60'
                                  }`}
                                >
                                  {match.winner === 'A' ? '✓ Punto Eq A' : 'Punto Eq A'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleToggleWinner(s.id, match.id, 'B')}
                                  className={`py-2 px-2 rounded-xl text-[11px] font-extrabold transition border ${
                                    match.winner === 'B'
                                      ? 'bg-[#FACC15] text-[#050505] border-[#FACC15]'
                                      : 'bg-[#1A1A1A] text-neutral-200 border-[#262626] hover:border-[#FACC15]/60'
                                  }`}
                                >
                                  {match.winner === 'B' ? '✓ Punto Eq B' : 'Punto Eq B'}
                                </button>
                              </div>

                              <div className="grid grid-cols-3 gap-1.5">
                                <input
                                  type="text"
                                  value={match.sets}
                                  onChange={(e) =>
                                    handleMatchFieldChange(s.id, match.id, 'sets', e.target.value)
                                  }
                                  placeholder="Sets (ej. 6-4 / 6-3)"
                                  className="col-span-1 bg-[#0A0A0A] border border-[#262626] rounded-lg px-2 py-1.5 text-[11px] text-white outline-none focus:border-[#FACC15]"
                                />
                                <select
                                  value={match.court}
                                  onChange={(e) =>
                                    handleMatchFieldChange(s.id, match.id, 'court', e.target.value)
                                  }
                                  className="bg-[#0A0A0A] border border-[#262626] rounded-lg px-1.5 py-1.5 text-[11px] text-white outline-none"
                                >
                                  {COURTS.map((c) => (
                                    <option key={c} value={c}>
                                      {c}
                                    </option>
                                  ))}
                                </select>
                                <input
                                  type="text"
                                  value={match.time}
                                  onChange={(e) =>
                                    handleMatchFieldChange(s.id, match.id, 'time', e.target.value)
                                  }
                                  placeholder="Hora"
                                  className="bg-[#0A0A0A] border border-[#262626] rounded-lg px-2 py-1.5 text-[11px] text-white outline-none focus:border-[#FACC15]"
                                />
                              </div>

                              <div className="grid grid-cols-2 gap-1.5">
                                <input
                                  type="text"
                                  value={match.pairA}
                                  onChange={(e) =>
                                    handleMatchFieldChange(s.id, match.id, 'pairA', e.target.value)
                                  }
                                  placeholder="Pareja Eq A"
                                  className="bg-[#0A0A0A] border border-[#262626] rounded-lg px-2 py-1.5 text-[11px] text-neutral-200 outline-none focus:border-[#EF4444]"
                                />
                                <input
                                  type="text"
                                  value={match.pairB}
                                  onChange={(e) =>
                                    handleMatchFieldChange(s.id, match.id, 'pairB', e.target.value)
                                  }
                                  placeholder="Pareja Eq B"
                                  className="bg-[#0A0A0A] border border-[#262626] rounded-lg px-2 py-1.5 text-[11px] text-neutral-200 outline-none focus:border-[#FACC15]"
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
