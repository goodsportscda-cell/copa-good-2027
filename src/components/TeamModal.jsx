import React, { useState, useRef } from 'react';
import {
  X,
  Users,
  Award,
  Camera,
  Plus,
  Trash2,
  Upload,
  FileText,
  Check,
  Loader2,
  UserCheck,
} from 'lucide-react';
import TeamAvatar from './TeamAvatar';
import { ZONES, CATEGORIES } from '../data/initialData';
import { uploadTournamentImage } from '../services/tournamentService';

export default function TeamModal({ team, isOrganizer, onClose, onSaveTeam }) {
  const [activeSection, setActiveSection] = useState('roster'); // 'roster' | 'photos'
  const [editingInfo, setEditingInfo] = useState(false);

  // Info form
  const [name, setName] = useState(team?.name || '');
  const [captain, setCaptain] = useState(team?.captain || '');
  const [sponsor, setSponsor] = useState(team?.sponsor || '');
  const [zone, setZone] = useState(team?.zone || 'Zona A');

  // Bulk roster paste
  const [showBulkPaste, setShowBulkPaste] = useState(false);
  const [bulkText, setBulkText] = useState('');

  // New individual roster row
  const [newRowCategory, setNewRowCategory] = useState(CATEGORIES[0]);
  const [newRowPair, setNewRowPair] = useState('');

  // Uploads & lightbox
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [lightboxUrl, setLightboxUrl] = useState(null);

  const logoInputRef = useRef(null);
  const photoInputRef = useRef(null);

  if (!team) return null;

  const handleSaveBasicInfo = (e) => {
    e.preventDefault();
    onSaveTeam({
      ...team,
      name: name.trim() || team.name,
      captain: captain.trim(),
      sponsor: sponsor.trim(),
      zone,
    });
    setEditingInfo(false);
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingLogo(true);
    try {
      const url = await uploadTournamentImage(
        file,
        `logos/${team.id}-${Date.now()}.webp`,
        { maxWidth: 280, maxHeight: 280, quality: 0.76 }
      );
      await onSaveTeam({ ...team, logoUrl: url });
    } catch (err) {
      alert(err.message || 'Error al subir el logo.');
    } finally {
      setUploadingLogo(false);
      e.target.value = '';
    }
  };

  const handlePhotoUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploadingPhoto(true);
    try {
      const uploadedPhotos = [];
      for (const file of files) {
        const url = await uploadTournamentImage(
          file,
          `gallery/${team.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}.webp`,
          { maxWidth: 720, maxHeight: 720, quality: 0.7 }
        );
        uploadedPhotos.push({
          id: `ph-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          url,
          caption: team.name,
        });
      }
      await onSaveTeam({
        ...team,
        photos: [...(team.photos || []), ...uploadedPhotos],
      });
    } catch (err) {
      alert(err.message || 'Error al subir fotos.');
    } finally {
      setUploadingPhoto(false);
      e.target.value = '';
    }
  };

  const handleDeletePhoto = (photoId) => {
    if (!isOrganizer) return;
    onSaveTeam({
      ...team,
      photos: (team.photos || []).filter((p) => p.id !== photoId),
    });
  };

  const handleBulkParse = () => {
    const lines = bulkText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const parsed = lines
      .map((line) => {
        const colonIdx = line.indexOf(':');
        if (colonIdx === -1) return null;
        return {
          category: line.slice(0, colonIdx).trim(),
          pair: line.slice(colonIdx + 1).trim(),
        };
      })
      .filter(Boolean);

    if (parsed.length === 0) {
      alert('No se detectaron filas válidas. Usá el formato: Categoría: Jugador 1 - Jugador 2');
      return;
    }

    onSaveTeam({ ...team, roster: parsed });
    setShowBulkPaste(false);
    setBulkText('');
  };

  const handleAddRosterRow = (e) => {
    e.preventDefault();
    if (!newRowPair.trim()) return;
    const nextRoster = [
      ...(team.roster || []),
      { category: newRowCategory, pair: newRowPair.trim() },
    ];
    onSaveTeam({ ...team, roster: nextRoster });
    setNewRowPair('');
  };

  const handleUpdateRosterPair = (index, value) => {
    const nextRoster = (team.roster || []).map((row, idx) =>
      idx === index ? { ...row, pair: value } : row
    );
    onSaveTeam({ ...team, roster: nextRoster });
  };

  const handleDeleteRosterRow = (index) => {
    const nextRoster = (team.roster || []).filter((_, idx) => idx !== index);
    onSaveTeam({ ...team, roster: nextRoster });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4">
      <div className="w-full max-w-lg max-h-[92vh] flex flex-col bg-[#0F172A] border border-slate-700/80 rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl">
        {/* Top Header */}
        <div className="p-4 bg-[#1E293B]/60 border-b border-slate-800 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="relative">
              <TeamAvatar team={team} size="xl" />
              {isOrganizer && (
                <>
                  <button
                    type="button"
                    disabled={uploadingLogo}
                    onClick={() => logoInputRef.current?.click()}
                    className="absolute -bottom-1.5 -right-1.5 p-1.5 rounded-full bg-[#A3E635] text-[#070D19] shadow-lg hover:brightness-110 transition"
                    title="Cambiar logo"
                  >
                    {uploadingLogo ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Camera className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <input
                    ref={logoInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                </>
              )}
            </div>

            <div>
              <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#A3E635]/15 text-[#A3E635] border border-[#A3E635]/30 mb-1">
                {team.zone}
              </span>
              <h3 className="text-lg font-black text-white leading-tight">{team.name}</h3>
              <p className="text-xs text-slate-300 flex items-center gap-1 mt-0.5">
                <UserCheck className="w-3.5 h-3.5 text-[#A3E635]" />
                Cap: <span className="font-semibold">{team.captain || 'Sin definir'}</span>
              </p>
              {team.sponsor && (
                <p className="text-[11px] text-[#FBBF24] flex items-center gap-1 mt-0.5 font-semibold">
                  <Award className="w-3.5 h-3.5" />
                  {team.sponsor}
                </p>
              )}
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800/80 text-slate-400 hover:text-white transition"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Organizer Edit Info Bar */}
        {isOrganizer && (
          <div className="px-4 py-2 bg-[#070D19]/70 border-b border-slate-800 flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#A3E635]">Modo Organizador</span>
            <button
              type="button"
              onClick={() => setEditingInfo(!editingInfo)}
              className="text-xs font-bold text-slate-200 underline decoration-[#A3E635]"
            >
              {editingInfo ? 'Cerrar edición' : 'Editar nombre / capitán / sponsor'}
            </button>
          </div>
        )}

        {/* Organizer Info Form */}
        {isOrganizer && editingInfo && (
          <form
            onSubmit={handleSaveBasicInfo}
            className="p-4 bg-[#070D19] border-b border-slate-800 space-y-2.5"
          >
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                  Nombre del Equipo
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                  Zona
                </label>
                <select
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                  className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                >
                  {ZONES.map((z) => (
                    <option key={z} value={z}>
                      {z}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                  Capitán
                </label>
                <input
                  type="text"
                  value={captain}
                  onChange={(e) => setCaptain(e.target.value)}
                  className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                  Sponsor
                </label>
                <input
                  type="text"
                  value={sponsor}
                  onChange={(e) => setSponsor(e.target.value)}
                  className="w-full bg-[#0F172A] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#A3E635] text-[#070D19] font-extrabold text-xs flex items-center justify-center gap-1.5"
            >
              <Check className="w-4 h-4" /> Guardar Datos del Equipo
            </button>
          </form>
        )}

        {/* Section Tabs */}
        <div className="grid grid-cols-2 p-2 gap-2 bg-[#070D19]/50 border-b border-slate-800">
          <button
            onClick={() => setActiveSection('roster')}
            className={`py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition ${
              activeSection === 'roster'
                ? 'bg-[#1E293B] text-[#A3E635] border border-[#A3E635]/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Users className="w-4 h-4" />
            Lista de Buena Fe ({team.roster?.length || 0})
          </button>
          <button
            onClick={() => setActiveSection('photos')}
            className={`py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition ${
              activeSection === 'photos'
                ? 'bg-[#1E293B] text-[#FBBF24] border border-[#FBBF24]/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Camera className="w-4 h-4" />
            Galería ({team.photos?.length || 0})
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {activeSection === 'roster' ? (
            <>
              {isOrganizer && (
                <div className="space-y-2 pb-2 border-b border-slate-800">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShowBulkPaste(!showBulkPaste);
                        if (!bulkText) {
                          setBulkText(
                            (team.roster || [])
                              .map((r) => `${r.category}: ${r.pair}`)
                              .join('\n')
                          );
                        }
                      }}
                      className="flex-1 py-2 px-3 rounded-xl bg-[#1E293B] hover:bg-slate-700 text-xs font-bold text-[#A3E635] border border-slate-700 flex items-center justify-center gap-1.5"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      {showBulkPaste ? 'Ocultar pegado en bloque' : 'Pegar Lista Completa'}
                    </button>
                  </div>

                  {showBulkPaste && (
                    <div className="bg-[#070D19] border border-slate-700 rounded-2xl p-3 space-y-2">
                      <p className="text-[11px] text-slate-400">
                        Formato por línea: <code className="text-[#A3E635]">Categoría: Jugador 1 - Jugador 2</code>
                      </p>
                      <textarea
                        rows={6}
                        value={bulkText}
                        onChange={(e) => setBulkText(e.target.value)}
                        placeholder="5ta Caballeros: Juan Pérez - Lucas Gómez"
                        className="w-full bg-[#0F172A] border border-slate-700 rounded-xl p-2.5 text-xs text-white outline-none focus:border-[#A3E635]"
                      />
                      <button
                        type="button"
                        onClick={handleBulkParse}
                        className="w-full py-2 rounded-xl bg-[#A3E635] text-[#070D19] font-extrabold text-xs"
                      >
                        Aplicar Lista de Buena Fe
                      </button>
                    </div>
                  )}

                  {/* Add single row */}
                  <form onSubmit={handleAddRosterRow} className="flex gap-1.5">
                    <select
                      value={newRowCategory}
                      onChange={(e) => setNewRowCategory(e.target.value)}
                      className="bg-[#070D19] border border-slate-700 rounded-xl px-2 py-2 text-[11px] text-white max-w-[135px]"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={newRowPair}
                      onChange={(e) => setNewRowPair(e.target.value)}
                      placeholder="Jugador 1 - Jugador 2"
                      className="flex-1 bg-[#070D19] border border-slate-700 rounded-xl px-2.5 py-2 text-xs text-white outline-none focus:border-[#A3E635]"
                    />
                    <button
                      type="submit"
                      className="px-3 rounded-xl bg-[#A3E635] text-[#070D19] font-black"
                      title="Agregar fila"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              )}

              {(team.roster || []).length === 0 ? (
                <p className="text-center text-xs text-slate-500 py-8">
                  Lista de Buena Fe aún no cargada.
                </p>
              ) : (
                <div className="space-y-2">
                  {(team.roster || []).map((row, idx) => (
                    <div
                      key={`${row.category}-${idx}`}
                      className="bg-[#1E293B]/50 border border-slate-800 rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2"
                    >
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-black uppercase tracking-wider text-[#A3E635]">
                          {row.category}
                        </span>
                        {isOrganizer ? (
                          <input
                            type="text"
                            value={row.pair}
                            onChange={(e) => handleUpdateRosterPair(idx, e.target.value)}
                            className="mt-0.5 w-full bg-[#070D19] border border-slate-700/80 rounded-lg px-2 py-1 text-xs text-white outline-none focus:border-[#A3E635]"
                          />
                        ) : (
                          <p className="text-xs font-semibold text-slate-100 mt-0.5 break-words">
                            {row.pair}
                          </p>
                        )}
                      </div>
                      {isOrganizer && (
                        <button
                          type="button"
                          onClick={() => handleDeleteRosterRow(idx)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition"
                          title="Eliminar fila"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            /* Photos Gallery Section */
            <div className="space-y-3">
              {isOrganizer && (
                <div>
                  <button
                    type="button"
                    disabled={uploadingPhoto}
                    onClick={() => photoInputRef.current?.click()}
                    className="w-full py-2.5 px-4 rounded-2xl border border-dashed border-[#FBBF24]/50 bg-[#FBBF24]/10 text-[#FBBF24] text-xs font-extrabold flex items-center justify-center gap-2 hover:bg-[#FBBF24]/15 transition"
                  >
                    {uploadingPhoto ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Comprimiendo y subiendo...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4" /> Subir Fotos a la Galería
                      </>
                    )}
                  </button>
                  <input
                    ref={photoInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </div>
              )}

              {(team.photos || []).length === 0 ? (
                <div className="text-center py-10 text-slate-500 text-xs">
                  <Camera className="w-8 h-8 mx-auto mb-2 opacity-40" />
                  Todavía no hay fotos cargadas para este equipo.
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  {(team.photos || []).map((photo) => (
                    <div
                      key={photo.id}
                      className="relative group rounded-2xl overflow-hidden border border-slate-800 bg-[#070D19] aspect-square"
                    >
                      <img
                        src={photo.url}
                        alt={photo.caption || team.name}
                        onClick={() => setLightboxUrl(photo.url)}
                        className="w-full h-full object-cover cursor-pointer hover:scale-105 transition duration-300"
                      />
                      {isOrganizer && (
                        <button
                          type="button"
                          onClick={() => handleDeletePhoto(photo.id)}
                          className="absolute top-2 right-2 p-1.5 rounded-full bg-black/70 text-rose-400 hover:bg-rose-600 hover:text-white transition"
                          title="Eliminar foto"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxUrl && (
        <div
          onClick={() => setLightboxUrl(null)}
          className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4"
        >
          <button
            onClick={() => setLightboxUrl(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-white"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightboxUrl}
            alt="Vista ampliada"
            className="max-w-full max-h-[85vh] rounded-2xl object-contain"
          />
        </div>
      )}
    </div>
  );
}
