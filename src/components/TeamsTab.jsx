import React, { useState, useMemo } from 'react';
import { Search, Users, Award, ChevronRight } from 'lucide-react';
import TeamAvatar from './TeamAvatar';
import TeamModal from './TeamModal';
import { ZONES } from '../data/initialData';

export default function TeamsTab({ teams, isOrganizer, onUpdateTeams }) {
  const [query, setQuery] = useState('');
  const [zoneFilter, setZoneFilter] = useState('Todas');
  const [selectedTeamId, setSelectedTeamId] = useState(null);

  const selectedTeam = useMemo(
    () => teams.find((t) => t.id === selectedTeamId) || null,
    [teams, selectedTeamId]
  );

  const filteredTeams = useMemo(() => {
    const q = query.trim().toLowerCase();
    return teams.filter((team) => {
      if (zoneFilter !== 'Todas' && team.zone !== zoneFilter) return false;
      if (!q) return true;

      const matchName = team.name.toLowerCase().includes(q);
      const matchCaptain = (team.captain || '').toLowerCase().includes(q);
      const matchPlayer = (team.roster || []).some((r) =>
        r.pair.toLowerCase().includes(q)
      );
      return matchName || matchCaptain || matchPlayer;
    });
  }, [teams, query, zoneFilter]);

  const handleSaveTeam = async (updatedTeam) => {
    const nextTeams = teams.map((t) => (t.id === updatedTeam.id ? updatedTeam : t));
    await onUpdateTeams(nextTeams);
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar equipo, capitán o jugador..."
          className="w-full bg-[#121212] border border-[#262626] focus:border-[#EF4444] rounded-2xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-neutral-500 outline-none transition"
        />
      </div>

      {/* Zone Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        {['Todas', ...ZONES].map((zone) => {
          const active = zoneFilter === zone;
          return (
            <button
              key={zone}
              onClick={() => setZoneFilter(zone)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
                active
                  ? 'bg-[#EF4444] text-white border-[#EF4444]'
                  : 'bg-[#121212] text-neutral-400 border-[#262626] hover:text-white'
              }`}
            >
              {zone}
            </button>
          );
        })}
      </div>

      {/* 12 Teams Grid */}
      {filteredTeams.length === 0 ? (
        <div className="bg-[#121212] border border-[#262626] rounded-2xl p-8 text-center">
          <Users className="w-8 h-8 text-neutral-600 mx-auto mb-2" />
          <p className="text-sm font-bold text-neutral-300">No se encontraron equipos o jugadores</p>
          <p className="text-xs text-neutral-500 mt-1">Probá con otro nombre o limpiá el buscador.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filteredTeams.map((team) => (
            <button
              key={team.id}
              onClick={() => setSelectedTeamId(team.id)}
              className="text-left bg-[#121212] hover:bg-[#1A1A1A] border border-[#262626] hover:border-[#EF4444]/50 rounded-2xl p-3.5 flex items-center justify-between gap-3 transition active:scale-[0.99] shadow-md"
            >
              <div className="flex items-center gap-3 min-w-0">
                <TeamAvatar team={team} size="md" />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-[#1A1A1A] text-[#EF4444] border border-[#EF4444]/30">
                      {team.zone}
                    </span>
                    {team.sponsor && (
                      <span className="text-[10px] text-[#FACC15] truncate flex items-center gap-0.5 font-semibold">
                        <Award className="w-3 h-3 shrink-0" />
                        {team.sponsor}
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-extrabold text-white truncate">{team.name}</h4>
                  <p className="text-xs text-neutral-400 truncate">
                    Cap: <span className="text-neutral-300 font-medium">{team.captain || 'A confirmar'}</span>
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-500 shrink-0" />
            </button>
          ))}
        </div>
      )}

      {/* Team Detail & Organizer Modal */}
      {selectedTeam && (
        <TeamModal
          team={selectedTeam}
          isOrganizer={isOrganizer}
          onClose={() => setSelectedTeamId(null)}
          onSaveTeam={handleSaveTeam}
        />
      )}
    </div>
  );
}
