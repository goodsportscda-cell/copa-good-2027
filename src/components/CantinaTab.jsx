import React from 'react';
import { Flame, Utensils, Droplets, Beer, MapPin, Navigation } from 'lucide-react';

const MENU_CATEGORIES = [
  {
    title: 'Parrilla del Predio',
    icon: Flame,
    accent: 'text-[#EF4444]',
    bgAccent: 'bg-[#EF4444]/15',
    items: [
      { name: 'Choripán Completo', desc: 'Pan artesanal, chimichurri y criolla' },
      { name: 'Bondiola a la Parrilla', desc: 'En sándwich con salsa especial' },
      { name: 'Vacío al Pan', desc: 'Corte tierno a las brasas' },
    ],
  },
  {
    title: 'Comidas Rápidas',
    icon: Utensils,
    accent: 'text-[#FACC15]',
    bgAccent: 'bg-[#FACC15]/15',
    items: [
      { name: 'Hamburguesa Good Doble', desc: 'Cheddar, panceta y papas fritas' },
      { name: 'Papas Fritas / Con Cheddar', desc: 'Porción grande para compartir' },
      { name: 'Empanadas & Tostados', desc: 'Carne, jamón y queso al horno' },
    ],
  },
  {
    title: 'Hidratación',
    icon: Droplets,
    accent: 'text-neutral-200',
    bgAccent: 'bg-[#1A1A1A]',
    items: [
      { name: 'Agua Mineral / Con Gas', desc: '500 ml y 1.5 L bien frías' },
      { name: 'Bebidas Isotónicas', desc: 'Gatorade / Powerade varios sabores' },
      { name: 'Gaseosas & Aguas Saborizadas', desc: 'Línea completa helada' },
    ],
  },
  {
    title: 'Tercer Tiempo',
    icon: Beer,
    accent: 'text-[#FACC15]',
    bgAccent: 'bg-[#FACC15]/15',
    items: [
      { name: 'Cervezas Tiradas y Latas', desc: 'Rubia, Roja e IPA bien frías' },
      { name: 'Fernet & Tragos Clásicos', desc: 'Jarras y vasos para el equipo' },
      { name: 'Picadas Post-Partido', desc: 'Tabla para 4 personas' },
    ],
  },
];

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Good+Sports+Padel+Carmen+de+Areco';

export default function CantinaTab() {
  return (
    <div className="space-y-4">
      {/* Venue Location Banner */}
      <div className="bg-gradient-to-br from-[#121212] to-[#1A1A1A] border border-[#EF4444]/40 rounded-3xl p-4 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#EF4444]/15 text-[#EF4444] border border-[#EF4444]/35 mb-2">
              <MapPin className="w-3 h-3" />
              Sede Oficial
            </span>
            <h3 className="text-base font-black text-white">
              Good Sports Pádel
            </h3>
            <p className="text-xs text-neutral-300 mt-0.5">
              Carmen de Areco, Provincia de Buenos Aires
            </p>
          </div>
        </div>

        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 w-full py-3 px-4 rounded-2xl bg-[#FACC15] text-[#050505] font-black text-xs sm:text-sm flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.99] transition shadow-lg shadow-[#FACC15]/20"
        >
          <Navigation className="w-4 h-4" />
          Abrir Ubicación en Google Maps
        </a>
      </div>

      {/* Cantina Menu */}
      <div className="space-y-3">
        {MENU_CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <div
              key={cat.title}
              className="bg-[#121212] border border-[#262626] rounded-2xl p-4 space-y-3"
            >
              <div className="flex items-center gap-2.5">
                <div className={`p-2 rounded-xl ${cat.bgAccent} ${cat.accent}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-black text-white uppercase tracking-wide">
                  {cat.title}
                </h4>
              </div>

              <div className="divide-y divide-[#262626]">
                {cat.items.map((item) => (
                  <div key={item.name} className="py-2 first:pt-0 last:pb-0">
                    <p className="text-xs sm:text-sm font-bold text-neutral-100">{item.name}</p>
                    <p className="text-[11px] text-neutral-400">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
