
import React, { useState } from 'react';

interface StudentGuideProps {
  guideStep: number;
  completedSteps: number[];
}

const StudentGuide: React.FC<StudentGuideProps> = ({ guideStep, completedSteps }) => {
  const [isOpen, setIsOpen] = useState(true);

  const steps = [
    { id: 1, text: "Press PLAY. Watch particles move." },
    { id: 2, text: "Wait until the status says BALANCED ⚖️." },
    { id: 3, text: "Click ADD A. Watch what happens!" },
    { id: 4, text: "Click RESET to start over." },
    { id: 5, text: "Click TAKE D. See the shift?" },
    { id: 6, text: "Click HEAT 🔥. Faster particles!" },
    { id: 7, text: "Experiment and find a new balance!" },
  ];

  return (
    <div className={`bg-white rounded-[2rem] shadow-xl border-4 border-sky-50 transition-all duration-500 overflow-hidden ${isOpen ? 'flex-shrink-0' : 'h-16'}`}>
      <div 
        className="bg-sky-500 px-6 py-4 flex items-center justify-between cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="text-white font-black uppercase tracking-widest text-sm flex items-center">
          <span className="mr-2">🎓</span> Student Guide
        </h3>
        <span className="text-white text-xs">{isOpen ? '▼' : '▲'}</span>
      </div>
      
      {isOpen && (
        <div className="p-6 space-y-3">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
            Follow the steps to master equilibrium:
          </p>
          <div className="space-y-3">
            {steps.map(step => (
              <div 
                key={step.id} 
                className={`flex items-start space-x-3 p-3 rounded-2xl transition-all ${guideStep === step.id ? 'bg-sky-50 border-2 border-sky-100 scale-105 shadow-md' : ''} ${completedSteps.includes(step.id) ? 'opacity-40' : ''}`}
              >
                <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${completedSteps.includes(step.id) ? 'bg-green-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                  {completedSteps.includes(step.id) ? '✓' : step.id}
                </div>
                <p className={`text-xs font-bold leading-relaxed ${guideStep === step.id ? 'text-sky-700' : 'text-slate-500'}`}>
                  {step.text}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-yellow-50 rounded-2xl border-2 border-yellow-100">
             <p className="text-[10px] font-black text-yellow-700 uppercase leading-normal">
               💡 Did you know? Equilibrium is dynamic! Particles still move and react even when amounts stay steady.
             </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentGuide;
