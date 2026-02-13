
import React, { useState, useEffect, useRef } from 'react';
import SimulationCanvas from './components/SimulationCanvas';
import Dashboard from './components/Dashboard';
import QuestPopup from './components/QuestPopup';
import OverviewTab from './components/OverviewTab';
import AssessmentTab from './components/AssessmentTab';
import { AppTab, BeakerState, BeakerId } from './types';
import { QUEST_STEPS } from './constants';

const INITIAL_BEAKERS: Record<BeakerId, BeakerState> = {
  Fe: {
    id: 'Fe',
    name: 'Fe(III)',
    volume: 15.0,
    baseColor: 'rgba(218, 165, 32, 0.4)', // Light golden yellow
    turbidity: 0,
    precipitateAmount: 0,
    precipitateColor: 'rgba(139, 69, 19, 0.8)', // Brownish
    labels: ['15mL', 'FeCl₃']
  },
  Cu: {
    id: 'Cu',
    name: 'Cu(II)',
    volume: 15.0,
    baseColor: 'rgba(173, 216, 230, 0.5)', // Pale blue
    turbidity: 0,
    precipitateAmount: 0,
    precipitateColor: 'rgba(255, 255, 255, 0.6)',
    labels: ['15mL', 'CuSO₄']
  },
  Co: {
    id: 'Co',
    name: 'Co(II)',
    volume: 15.0,
    baseColor: 'rgba(255, 182, 193, 0.6)', // Pink
    turbidity: 0,
    precipitateAmount: 0,
    precipitateColor: 'rgba(0, 206, 209, 0.7)', // Blue-ish ppt
    labels: ['15mL', 'CoCl₂']
  }
};

const REAGENT_COLORS: Record<string, string> = {
  NaOH: 'rgba(255, 255, 255, 0.7)',
  NH3: 'rgba(224, 242, 254, 0.7)',
  HCl: 'rgba(254, 226, 226, 0.7)'
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('OVERVIEW');
  const [beakers, setBeakers] = useState<Record<BeakerId, BeakerState>>(INITIAL_BEAKERS);
  const [questStepIdx, setQuestStepIdx] = useState(0);
  const [isSwirling, setIsSwirling] = useState(false);
  const [pouringReagent, setPouringReagent] = useState<{name: string, color: string} | null>(null);
  const [notes, setNotes] = useState<string[]>([]);

  const swirlTimeout = useRef<number | null>(null);
  const pourTimeout = useRef<number | null>(null);

  const currentStep = QUEST_STEPS[questStepIdx];
  const activeBeaker = currentStep?.system || 'Fe';

  const addNote = (text: string) => {
    setNotes(prev => [...prev.slice(-15), text]);
  };

  const handleAction = (action: string) => {
    if (!currentStep) return;

    if (action === 'SWIRL') {
      setIsSwirling(true);
      if (swirlTimeout.current) window.clearTimeout(swirlTimeout.current);
      swirlTimeout.current = window.setTimeout(() => {
        setIsSwirling(false);
        if (currentStep.targetAction === 'SWIRL') {
           advanceQuest();
        }
      }, 2500);
      return;
    }

    if (action.startsWith('ADD_')) {
      const reagent = action.replace('ADD_', '');
      setPouringReagent({ name: reagent, color: REAGENT_COLORS[reagent] || 'white' });
      
      if (pourTimeout.current) window.clearTimeout(pourTimeout.current);
      pourTimeout.current = window.setTimeout(() => {
        setPouringReagent(null);
        applyReagentEffect(reagent);
        if (currentStep.targetAction === action) {
           advanceQuest();
        }
      }, 1800);
      return;
    }
  };

  const applyReagentEffect = (reagent: string) => {
    const b = beakers[activeBeaker];
    let newB = { ...b };
    newB.volume += 5.0;

    if (reagent === 'NAOH') {
      if (activeBeaker === 'Fe') {
        newB.turbidity = 0.5;
        newB.precipitateAmount = 0.6;
      }
      addNote(`Poured 5mL NaOH into ${activeBeaker}.`);
    } else if (reagent === 'NH3') {
      if (activeBeaker === 'Cu') {
        newB.baseColor = 'rgba(0, 0, 150, 0.95)'; // Intense Blue-Violet
      } else if (activeBeaker === 'Co') {
        newB.turbidity = 0.3;
        newB.precipitateAmount = 0.5;
        newB.precipitateColor = 'rgba(0, 191, 255, 0.7)';
        newB.baseColor = 'rgba(255, 250, 205, 0.8)'; 
      }
      addNote(`Poured 5mL NH₃ into ${activeBeaker}.`);
    } else if (reagent === 'HCL') {
      if (activeBeaker === 'Fe') {
        newB.turbidity = 0;
        newB.precipitateAmount = 0;
        newB.baseColor = INITIAL_BEAKERS.Fe.baseColor;
      } else if (activeBeaker === 'Cu') {
        newB.baseColor = INITIAL_BEAKERS.Cu.baseColor;
      } else if (activeBeaker === 'Co') {
        newB.baseColor = INITIAL_BEAKERS.Co.baseColor;
        newB.precipitateAmount = 0;
        newB.turbidity = 0;
      }
      addNote(`Added 5mL HCl to ${activeBeaker}.`);
    }

    setBeakers(prev => ({ ...prev, [activeBeaker]: newB }));
  };

  const advanceQuest = () => {
    if (questStepIdx === QUEST_STEPS.length - 1) {
      setActiveTab('ASSESSMENT');
    } else {
      setQuestStepIdx(prev => prev + 1);
    }
  };

  const startQuest = () => {
    setActiveTab('BENCH');
    setQuestStepIdx(0);
    setNotes(["Bench session initialized."]);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const action = e.dataTransfer.getData("action");
    if (action) {
      handleAction(action);
    }
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-[#e2e8f0] overflow-hidden font-sans">
      <nav className="bg-white border-b-4 border-slate-300 px-8 py-2 flex items-center justify-between z-50 shadow-md">
        <div className="flex items-center space-x-4">
           <div className="bg-indigo-700 text-white px-3 py-1 rounded-lg font-black italic shadow-sm text-xs">VIRTUAL LAB PRO</div>
           <div className="flex space-x-1">
             {(['OVERVIEW', 'BENCH', 'ASSESSMENT'] as AppTab[]).map(tab => (
               <button 
                 key={tab}
                 onClick={() => setActiveTab(tab)}
                 className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-50'}`}
               >
                 {tab}
               </button>
             ))}
           </div>
        </div>
        <div className="flex items-center space-x-4 text-[10px] font-bold text-slate-400">
           <span>{currentStep ? `Progress: ${Math.round(((questStepIdx + 1) / QUEST_STEPS.length) * 100)}%` : 'Ready'}</span>
           <div className="w-24 h-1.5 bg-slate-200 rounded-full overflow-hidden border border-slate-300">
              <div className="h-full bg-indigo-500 transition-all duration-500" style={{width: `${((questStepIdx + 1) / QUEST_STEPS.length) * 100}%`}} />
           </div>
        </div>
      </nav>

      <div className="flex-1 overflow-hidden relative">
        {activeTab === 'OVERVIEW' && <OverviewTab onStart={startQuest} />}
        
        {activeTab === 'BENCH' && (
          <div className="flex h-full p-4 space-x-4">
            <div className="w-[72%] flex flex-col space-y-4">
              <div 
                className="flex-1 bg-[#cbd5e1] rounded-[2.5rem] shadow-inner border-8 border-white relative flex flex-col items-center justify-center transition-colors"
                onDragOver={(e) => e.preventDefault()}
                onDrop={onDrop}
              >
                {/* Desk Label */}
                <div className="absolute top-6 z-10">
                   <div className="bg-slate-900 text-white px-6 py-1.5 rounded-full font-black text-[9px] uppercase tracking-[0.2em] shadow-2xl border border-slate-700">
                      Active Bench Station: {activeBeaker}
                   </div>
                </div>

                <div className="flex space-x-8 md:space-x-12 mt-4">
                  {Object.values(beakers).map(b => (
                    <div 
                      key={b.id} 
                      className={`relative transition-all duration-500 ${activeBeaker === b.id ? 'scale-110 drop-shadow-2xl' : 'opacity-30 grayscale-[50%] scale-90'}`}
                    >
                      <SimulationCanvas 
                        beaker={b} 
                        isSwirling={isSwirling && activeBeaker === b.id} 
                        pouringReagent={activeBeaker === b.id ? pouringReagent : null}
                      />
                      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-center w-full">
                         <span className={`px-4 py-1 rounded-full font-black text-[9px] uppercase tracking-widest border-2 ${activeBeaker === b.id ? 'bg-indigo-700 border-indigo-400 text-white shadow-xl' : 'bg-white border-slate-200 text-slate-400'}`}>
                           {b.name} Beaker
                         </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Dashboard onAction={handleAction} activeBeaker={activeBeaker} questStep={questStepIdx} pouring={!!pouringReagent} />
            </div>

            <div className="w-[28%] flex flex-col space-y-4 overflow-hidden">
              <QuestPopup stepIdx={questStepIdx} onAdvance={advanceQuest} onGoToAssessment={() => setActiveTab('ASSESSMENT')} />
              
              <div className="bg-white p-4 rounded-[2rem] shadow-lg border-2 border-slate-100 flex flex-col overflow-hidden">
                <h3 className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 border-b border-slate-50 pb-2">Lab Record</h3>
                <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 custom-scrollbar">
                  {notes.map((note, i) => (
                    <div key={i} className="text-[9px] font-bold text-slate-500 bg-slate-50 p-2 rounded-lg border border-slate-100 italic leading-tight">
                      {note}
                    </div>
                  ))}
                  {notes.length === 0 && <span className="text-[9px] text-slate-300 italic">Logs pending...</span>}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ASSESSMENT' && <AssessmentTab />}
      </div>
    </div>
  );
};

export default App;
