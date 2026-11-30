import React, { useState, useEffect } from 'react';
import { Radio, Users, BookOpen, Lock, Unlock, Trophy } from 'lucide-react';
import LiveTab from './components/LiveTab';
import TeamsTab from './components/TeamsTab';
import RulesTab from './components/RulesTab';
// import CantinaTab from './components/CantinaTab';
import OrganizerPinModal from './components/OrganizerPinModal';
import { INITIAL_TOURNAMENT_DATA } from './data/initialData';
import { subscribeTournament, saveTournamentData } from './services/tournamentService';
import { isFirebaseConfigured } from './firebase';

const TABS = [
  { id: 'live', label: 'En Vivo', icon: Radio },
  { id: 'teams', label: 'Equipos', icon: Users },
  { id: 'rules', label: 'Reglamento', icon: BookOpen },
  // { id: 'cantina', label: 'Cantina', icon: Coffee },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('live');
  const [tournamentData, setTournamentData] = useState(INITIAL_TOURNAMENT_DATA);
  const [loading, setLoading] = useState(true);
  const [isOrganizer, setIsOrganizer] = useState(
    () => sessionStorage.getItem('copa_good_org') === '1'
  );
  const [showOrgModal, setShowOrgModal] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeTournament(
      (data) => {
        if (data?.teams && data?.series) {
          setTournamentData(data);
        }
        setLoading(false);
      },
      (err) => {
        console.error('Error de sincronización:', err);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  const persistUpdate = async (nextData) => {
    setTournamentData(nextData);
    try {
      await saveTournamentData(nextData);
    } catch (err) {
      console.error('Error guardando datos:', err);
    }
  };

  const handleUpdateSeries = (nextSeries) =>
    persistUpdate({ ...tournamentData, series: nextSeries });

  const handleUpdateTeams = (nextTeams) =>
    persistUpdate({ ...tournamentData, teams: nextTeams });

  const handleOrganizerLogin = () => {
    setIsOrganizer(true);
    sessionStorage.setItem('copa_good_org', '1');
  };

  const handleOrganizerLogout = () => {
    setIsOrganizer(false);
    sessionStorage.removeItem('copa_good_org');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-neutral-100 flex flex-col">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#050505]/95 backdrop-blur-md border-b border-[#262626]">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#EF4444] to-[#DC2626] text-[#FACC15] flex items-center justify-center shrink-0 shadow-lg shadow-[#EF4444]/25 border border-[#EF4444]/50">
              <Trophy className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h1 className="text-xs sm:text-sm font-black tracking-tight text-white truncate">
                  2DA COPA GOOD DE VERANO 2027
                </h1>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-neutral-400 font-semibold">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isFirebaseConfigured ? 'bg-[#EF4444] animate-pulse' : 'bg-[#FACC15]'
                  }`}
                />
                <span className="truncate">Good Sports Pádel · Carmen de Areco</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowOrgModal(true)}
            className={`shrink-0 px-3 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 border transition ${
              isOrganizer
                ? 'bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/50'
                : 'bg-[#121212] text-neutral-300 border-[#262626] hover:border-neutral-600'
            }`}
          >
            {isOrganizer ? (
              <Unlock className="w-3.5 h-3.5" />
            ) : (
              <Lock className="w-3.5 h-3.5 text-[#FACC15]" />
            )}
            <span>Organizador</span>
          </button>
        </div>
      </header>

      {/* Main Scrollable Content */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 pt-4 pb-28">
        {loading ? (
          <div className="py-20 text-center space-y-3">
            <div className="w-10 h-10 border-4 border-[#EF4444]/30 border-t-[#EF4444] rounded-full animate-spin mx-auto" />
            <p className="text-xs font-bold text-neutral-400">Cargando torneo en vivo...</p>
          </div>
        ) : (
          <>
            {activeTab === 'live' && (
              <LiveTab
                teams={tournamentData.teams}
                series={tournamentData.series}
                isOrganizer={isOrganizer}
                onUpdateSeries={handleUpdateSeries}
              />
            )}
            {activeTab === 'teams' && (
              <TeamsTab
                teams={tournamentData.teams}
                isOrganizer={isOrganizer}
                onUpdateTeams={handleUpdateTeams}
              />
            )}
            {activeTab === 'rules' && <RulesTab />}
            {/* activeTab === 'cantina' && <CantinaTab /> */}
          </>
        )}
      </main>

      {/* Bottom Fixed Navigation */}
      <nav className="fixed bottom-0 inset-x-0 z-40 bg-[#121212]/95 backdrop-blur-lg border-t border-[#262626] pb-[env(safe-area-inset-bottom)]">
        <div className="max-w-2xl mx-auto grid grid-cols-3 h-16">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center gap-1 transition relative ${
                  active ? 'text-[#FACC15]' : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                {active && (
                  <span className="absolute top-0 w-10 h-0.5 rounded-full bg-[#FACC15]" />
                )}
                <Icon className={`w-5 h-5 ${active ? 'stroke-[2.5]' : 'stroke-[2]'}`} />
                <span className="text-[11px] font-extrabold tracking-tight">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Organizer PIN & Backup Modal */}
      <OrganizerPinModal
        isOpen={showOrgModal}
        onClose={() => setShowOrgModal(false)}
        isOrganizer={isOrganizer}
        onLogin={handleOrganizerLogin}
        onLogout={handleOrganizerLogout}
        tournamentData={tournamentData}
        onImportData={persistUpdate}
        onResetSampleData={() => persistUpdate(INITIAL_TOURNAMENT_DATA)}
      />
    </div>
  );
}
