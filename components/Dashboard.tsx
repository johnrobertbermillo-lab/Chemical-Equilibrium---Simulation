
import React from 'react';
import { BeakerId } from '../types';
import { QUEST_STEPS } from '../constants';

interface DashboardProps {
  onAction: (action: string) => void;
  activeBeaker: BeakerId;
  questStep: number;
  pouring: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ onAction, activeBeaker, questStep, pouring }) => {
  const currentStep = QUEST_STEPS[questStep];
  const targetAction = currentStep?.targetAction;

  return (
    <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border-4 border-slate-200 flex items-center justify-between">
      <div className="flex space-x-12 items-center">
        <div className="flex flex-col space-y-3">
           <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Available Reagents (Drag to Beaker)</span>
           <div className="flex space-x-8">
              <ReagentFlask 
                onAction={() => onAction('ADD_NAOH')} 
                actionKey="ADD_NAOH"
                label="NaOH" 
                color="#fcd34d" 
                highlight={targetAction === 'ADD_NAOH'} 
                disabled={pouring}
              />
              <ReagentFlask 
                onAction={() => onAction('ADD_NH3')} 
                actionKey="ADD_NH3"
                label="NH₃" 
                color="#60a5fa" 
                highlight={targetAction === 'ADD_NH3'} 
                disabled={pouring}
              />
              <ReagentFlask 
                onAction={() => onAction('ADD_HCL')} 
                actionKey="ADD_HCL"
                label="HCl" 
                color="#f87171" 
                highlight={targetAction === 'ADD_HCL'} 
                disabled={pouring}
              />
           </div>
        </div>

        <div className="h-14 w-px bg-slate-100 mx-4" />

        <button 
          onClick={() => onAction('SWIRL')}
          disabled={pouring}
          className={`group relative flex flex-col items-center p-4 px-10 rounded-2xl shadow-xl transition-all active:scale-95 ${targetAction === 'SWIRL' ? 'bg-indigo-700 ring-4 ring-indigo-100 animate-pulse shadow-indigo-200' : 'bg-slate-800'} text-white disabled:opacity-50`}
        >
          <span className="text-xl mb-1 group-hover:rotate-180 transition-transform duration-700">🔄</span>
          <span className="text-[9px] font-black uppercase tracking-widest">Swirl Contents</span>
        </button>
      </div>

      <div className="text-right">
         <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Observation Target</div>
         <div className="bg-slate-50 px-5 py-2 rounded-xl border-2 border-slate-200">
            <span className="text-xl font-black text-slate-700 tracking-tighter uppercase">{activeBeaker} Station</span>
         </div>
      </div>
    </div>
  );
};

const ReagentFlask: React.FC<{ onAction: () => void, actionKey: string, label: string, color: string, highlight?: boolean, disabled?: boolean }> = ({ onAction, actionKey, label, color, highlight, disabled }) => {
  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData("action", actionKey);
  };

  return (
    <div 
      draggable={!disabled}
      onDragStart={handleDragStart}
      onClick={onAction}
      className={`group relative flex flex-col items-center justify-center w-16 cursor-grab active:cursor-grabbing transition-all ${highlight ? 'scale-110' : 'hover:scale-105'} ${disabled ? 'opacity-30 pointer-events-none' : ''}`}
    >
      <div className={`relative w-10 h-12 transition-all`}>
        <div className={`absolute inset-0 bg-white border-2 border-slate-500 rounded-b-md rounded-t-sm clip-flask ${highlight ? 'border-indigo-500 border-4 shadow-lg shadow-indigo-200' : ''}`}>
          <div className="absolute bottom-0 w-full" style={{ height: '60%', backgroundColor: color, opacity: 0.7 }} />
        </div>
      </div>
      <span className={`mt-2 text-[10px] font-black uppercase tracking-widest ${highlight ? 'text-indigo-600' : 'text-slate-500'}`}>{label}</span>
      
      <style dangerouslySetInnerHTML={{ __html: `
        .clip-flask {
          clip-path: polygon(30% 0%, 70% 0%, 70% 30%, 100% 100%, 0% 100%, 30% 30%);
        }
      `}} />
    </div>
  );
};

export default Dashboard;
