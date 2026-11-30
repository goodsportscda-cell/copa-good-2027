import React, { useState, useRef } from 'react';
import { Lock, Unlock, Download, Upload, RotateCcw, X, CheckCircle2, AlertTriangle, Database } from 'lucide-react';
import { ORGANIZER_PIN } from '../data/initialData';
import { isFirebaseConfigured } from '../firebase';

export default function OrganizerPinModal({
  isOpen,
  onClose,
  isOrganizer,
  onLogin,
  onLogout,
  tournamentData,
  onImportData,
  onResetSampleData,
}) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (pin.trim() === ORGANIZER_PIN) {
      setError('');
      setPin('');
      onLogin();
    } else {
      setError('PIN incorrecto. Verificá e intentá nuevamente.');
    }
  };

  const handleExportJson = () => {
    const dataStr = JSON.stringify(tournamentData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `respaldo-copa-good-2027-${dateStamp}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('Respaldo JSON descargado correctamente.');
  };

  const handleImportJson = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!Array.isArray(parsed.teams) || !Array.isArray(parsed.series)) {
        throw new Error('El archivo JSON no tiene el formato válido del torneo.');
      }
      await onImportData(parsed);
      setStatusMsg('Respaldo importado y sincronizado.');
      setError('');
    } catch (err) {
      setError(err.message || 'No se pudo importar el archivo JSON.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4">
      <div className="w-full max-w-md bg-[#0F172A] border border-slate-700/80 rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl animate-in fade-in slide-in-from-bottom-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className={`p-2 rounded-xl ${isOrganizer ? 'bg-[#A3E635]/15 text-[#A3E635]' : 'bg-[#FBBF24]/15 text-[#FBBF24]'}`}>
              {isOrganizer ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                {isOrganizer ? 'Panel Organizador' : 'Acceso Organizador'}
              </h3>
              <p className="text-xs text-slate-400">
                {isOrganizer ? 'Edición en vivo habilitada' : 'Ingresá el PIN para editar el torneo'}
              </p>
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

        {!isOrganizer ? (
          <form onSubmit={handlePinSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                PIN Numérico
              </label>
              <input
                type="password"
                inputMode="numeric"
                pattern="[0-9]*"
                autoFocus
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  setError('');
                }}
                placeholder="••••"
                className="w-full text-center text-2xl tracking-[0.5em] font-black bg-[#070D19] border border-slate-700 focus:border-[#A3E635] rounded-2xl py-3.5 px-4 text-white outline-none transition"
              />
            </div>
            {error && (
              <p className="text-xs text-rose-400 flex items-center gap-1.5 bg-rose-500/10 border border-rose-500/20 rounded-xl px-3 py-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                {error}
              </p>
            )}
            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-[#A3E635] text-[#070D19] font-extrabold text-sm hover:brightness-110 active:scale-[0.99] transition"
            >
              Desbloquear Modo Organizador
            </button>
          </form>
        ) : (
          <div className="space-y-3">
            <div
              className={`rounded-2xl p-3 border text-xs flex items-start gap-2.5 ${
                isFirebaseConfigured
                  ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
                  : 'bg-amber-500/10 border-amber-500/25 text-amber-200'
              }`}
            >
              <Database className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">
                  {isFirebaseConfigured ? 'Firebase Conectado (Tiempo Real)' : 'Modo Local / Demo Activo'}
                </p>
                <p className="opacity-85 mt-0.5">
                  {isFirebaseConfigured
                    ? 'Todos los cambios se sincronizan al instante con los espectadores.'
                    : 'Pegá tus credenciales en src/firebase.js para sincronizar en la nube.'}
                </p>
              </div>
            </div>

            {statusMsg && (
              <p className="text-xs text-[#A3E635] flex items-center gap-1.5 bg-[#A3E635]/10 border border-[#A3E635]/20 rounded-xl px-3 py-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {statusMsg}
              </p>
            )}

            {error && (
              <p className="text-xs text-rose-400 flex items-center gap-1.5 bg-rose-500/10 border border-rose-500/20 rounded-xl px-3 py-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                {error}
              </p>
            )}

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleExportJson}
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-2xl bg-[#1E293B] hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 transition"
              >
                <Download className="w-4 h-4 text-[#A3E635]" />
                Exportar JSON
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-2xl bg-[#1E293B] hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 transition"
              >
                <Upload className="w-4 h-4 text-[#FBBF24]" />
                Importar JSON
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportJson}
                className="hidden"
              />
            </div>

            <button
              type="button"
              onClick={async () => {
                if (
                  window.confirm(
                    '¿Seguro que querés limpiar y vaciar todos los datos en Firestore? Se borrarán los resultados, nombres, logos y fotos cargados.'
                  )
                ) {
                  await onResetSampleData();
                  setStatusMsg('Base de datos limpiada y reiniciada en Firestore.');
                }
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-2xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Limpiar / Vaciar Datos en Firestore
            </button>

            <button
              type="button"
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="w-full py-3 rounded-2xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 font-bold text-xs border border-rose-500/30 transition"
            >
              Salir del Modo Organizador
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
