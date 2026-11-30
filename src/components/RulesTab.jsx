import React, { useState } from 'react';
import { Calendar, ChevronDown, Trophy, ShieldCheck, Users, Clock } from 'lucide-react';

const KEY_DATES = [
  { label: 'Cierre de Listas', date: '27/12/2026', accent: 'text-[#FBBF24]' },
  { label: 'Sorteo de Zonas', date: '03/01/2027', accent: 'text-[#A3E635]' },
  { label: 'Inicio de Copa', date: '07/01/2027', accent: 'text-white' },
];

const RULES_SECTIONS = [
  {
    id: 'formato',
    title: '1. Formato de Competencia',
    icon: Trophy,
    paragraphs: [
      'La 2da Copa Good de Verano 2027 contará con un cupo máximo de 12 equipos, divididos en zonas para la fase inicial y posterior etapa eliminatoria de Playoffs.',
      'Cada cruce entre dos equipos se disputa al mejor de 9 categorías oficiales: 5ta Caballeros, 6ta Caballeros, 7ma Caballeros, 8va Caballeros, 6ta Damas, 7ma Damas, 8va Damas, Mixto A y Mixto B.',
    ],
  },
  {
    id: 'puntuacion',
    title: '2. Puntuación y Regla de Corte en Playoffs',
    icon: ShieldCheck,
    paragraphs: [
      'Cada categoría ganada suma 1 punto para el marcador global de la serie (sobre un total de 9 puntos en juego). En fase de zonas, el equipo ganador de la serie suma 2 puntos en la tabla.',
      'Regla de Corte en Playoffs: Al llegar un equipo a los 5 puntos ganados, el cruce se da por finalizado automáticamente, salvo que el equipo perdedor manifieste su deseo de terminar de jugar la serie.',
    ],
  },
  {
    id: 'categorias',
    title: '3. Categorías de Jugadores y Reemplazos',
    icon: Users,
    paragraphs: [
      'Se tomarán las categorías vigentes de cada jugador hasta el 20 de diciembre de 2026.',
      'En el caso de jugadores que no hayan jugado en el complejo (Good Sports), se tomará la categoría que tengan registrada en el Circuito de Carmen de Areco o en el de su respectiva localidad.',
      'Las Listas de Buena Fe permanecerán abiertas hasta el 27/12/2026. Ante lesión o fuerza mayor debidamente justificada una vez cerrado el plazo, se aplicará el protocolo de reemplazo habilitando únicamente un jugador suplente de igual o menor categoría.',
    ],
  },
  {
    id: 'puntualidad',
    title: '4. Puntualidad y Tolerancia',
    icon: Clock,
    paragraphs: [
      'Se establece un máximo de 15 minutos de tolerancia desde el llamado oficial a cancha por parte de la organización.',
      'Superado ese plazo sin la presencia de la pareja, se dará por perdido el punto de esa categoría por W.O.',
    ],
  },
];

export default function RulesTab() {
  const [openId, setOpenId] = useState('formato');

  return (
    <div className="space-y-4">
      {/* Highlighted Key Dates Card */}
      <div className="bg-gradient-to-br from-[#0F172A] via-[#0F172A] to-[#1E293B] border border-[#FBBF24]/35 rounded-3xl p-4 shadow-xl">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-2 rounded-xl bg-[#FBBF24]/15 text-[#FBBF24]">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-wider">
              Fechas Clave del Torneo
            </h3>
            <p className="text-[11px] text-slate-400">Agendá los plazos oficiales</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {KEY_DATES.map((item) => (
            <div
              key={item.label}
              className="bg-[#070D19]/80 border border-slate-800 rounded-2xl p-2.5 text-center"
            >
              <p className="text-[10px] font-bold text-slate-400 leading-tight mb-1">
                {item.label}
              </p>
              <p className={`text-xs sm:text-sm font-black ${item.accent}`}>{item.date}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Collapsible Accordions */}
      <div className="space-y-2.5">
        {RULES_SECTIONS.map((section) => {
          const isOpen = openId === section.id;
          const Icon = section.icon;
          return (
            <div
              key={section.id}
              className={`bg-[#0F172A] border rounded-2xl overflow-hidden transition ${
                isOpen ? 'border-[#A3E635]/40' : 'border-slate-800/90'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : section.id)}
                className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-xl ${
                      isOpen
                        ? 'bg-[#A3E635]/15 text-[#A3E635]'
                        : 'bg-[#1E293B] text-slate-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-extrabold text-white">{section.title}</span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#A3E635]' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-1 border-t border-slate-800/60 space-y-2.5">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
