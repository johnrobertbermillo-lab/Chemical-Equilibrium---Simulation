
import React from 'react';

interface OverviewTabProps {
  onStart: () => void;
}

const OverviewTab: React.FC<OverviewTabProps> = ({ onStart }) => {
  return (
    <div className="h-full overflow-y-auto p-12 bg-slate-50">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-black text-slate-800 tracking-tighter">Pre-Lab Training</h1>
          <p className="text-xl text-slate-500 font-medium">Preparing for Precipitation and Complex-Ion Systems</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <SectionCard title="🎯 Objectives" icon="🔬" items={[
            "Understand dynamic equilibrium.",
            "Predict shifts with acids/bases.",
            "Use visible evidence (solid/color)."
          ]} />
          <SectionCard title="💡 Concepts" icon="⚡" items={[
            "Equilibrium: Simultaneous reactions.",
            "Stress: Adding chemical changes.",
            "Le Châtelier: Systems restore balance."
          ]} />
          <SectionCard title="📚 Vocabulary" icon="📘" items={[
            "Precipitate: Insoluble solid.",
            "Complex Ion: Metal + Ligands.",
            "Shift: Changing direction."
          ]} />
        </div>

        <div className="flex justify-center pt-8">
          <button 
            onClick={onStart}
            className="group bg-indigo-600 hover:bg-indigo-700 text-white px-12 py-5 rounded-[2.5rem] shadow-2xl transition-all hover:scale-105 active:scale-95 flex items-center space-x-4"
          >
            <span className="text-2xl font-black uppercase tracking-widest">Begin Pre-Lab</span>
            <span className="text-3xl group-hover:translate-x-2 transition-transform">🧪</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const SectionCard: React.FC<{ title: string, icon: string, items: string[] }> = ({ title, icon, items }) => (
  <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border-4 border-white space-y-4">
    <div className="flex items-center space-x-3">
      <span className="text-3xl">{icon}</span>
      <h3 className="text-lg font-black text-slate-700 uppercase tracking-wider">{title}</h3>
    </div>
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start space-x-3">
          <span className="text-indigo-500 font-bold">•</span>
          <span className="text-sm font-semibold text-slate-500 leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default OverviewTab;
