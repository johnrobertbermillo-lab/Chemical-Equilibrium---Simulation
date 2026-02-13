
import React, { useState } from 'react';
import { ASSESSMENT_QUESTIONS } from '../constants';

const AssessmentTab: React.FC = () => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);

  const handleSelect = (qId: number, optIdx: number) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [qId]: optIdx }));
  };

  const nextQ = () => setCurrentIdx(prev => Math.min(ASSESSMENT_QUESTIONS.length - 1, prev + 1));
  const prevQ = () => setCurrentIdx(prev => Math.max(0, prev - 1));

  const score = ASSESSMENT_QUESTIONS.filter(q => answers[q.id] === q.correctIndex).length;

  if (submitted) {
    return (
      <div className="h-full overflow-y-auto p-12 bg-slate-50 flex flex-col items-center">
        <div className="max-w-3xl w-full bg-white p-12 rounded-[3rem] shadow-2xl border-8 border-white text-center space-y-8">
           <div className="text-6xl">📊</div>
           <h2 className="text-4xl font-black text-slate-800 tracking-tighter">Results: {score} / {ASSESSMENT_QUESTIONS.length}</h2>
           <div className="space-y-6 text-left max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
             {ASSESSMENT_QUESTIONS.map(q => {
               const isCorrect = answers[q.id] === q.correctIndex;
               return (
                 <div key={q.id} className={`p-6 rounded-[2rem] border-4 ${isCorrect ? 'bg-green-50 border-green-100' : 'bg-rose-50 border-rose-100'}`}>
                   <p className="font-bold text-slate-800 text-sm mb-2">{q.question}</p>
                   <p className={`text-[10px] font-black uppercase mb-1 ${isCorrect ? 'text-green-600' : 'text-rose-600'}`}>
                     {isCorrect ? 'Correct!' : 'Review Required'}
                   </p>
                   <p className="text-xs text-slate-500 font-medium italic">{q.explanation}</p>
                 </div>
               );
             })}
           </div>
           <button 
             onClick={() => { setSubmitted(false); setAnswers({}); setCurrentIdx(0); }} 
             className="bg-indigo-600 text-white px-10 py-4 rounded-full font-black uppercase tracking-widest"
           >
             Retry Training
           </button>
        </div>
      </div>
    );
  }

  const q = ASSESSMENT_QUESTIONS[currentIdx];

  return (
    <div className="h-full overflow-y-auto p-12 bg-slate-50 flex flex-col items-center">
      <div className="max-w-2xl w-full bg-white p-10 rounded-[3rem] shadow-2xl border-4 border-white space-y-8">
        <div className="flex justify-between items-center border-b pb-4">
           <span className="text-xs font-black text-indigo-500 uppercase tracking-widest">Question {currentIdx + 1} of {ASSESSMENT_QUESTIONS.length}</span>
           <div className="h-2 w-32 bg-slate-100 rounded-full overflow-hidden">
             <div className="h-full bg-indigo-500" style={{width: `${((currentIdx + 1) / ASSESSMENT_QUESTIONS.length) * 100}%`}} />
           </div>
        </div>

        <h2 className="text-xl font-black text-slate-800 leading-tight">{q.question}</h2>

        <div className="space-y-3">
          {q.options.map((opt, i) => (
            <button 
              key={i}
              onClick={() => handleSelect(q.id, i)}
              className={`w-full text-left p-5 rounded-2xl border-4 transition-all ${answers[q.id] === i ? 'bg-indigo-600 border-indigo-700 text-white shadow-lg scale-[1.02]' : 'bg-slate-50 border-slate-100 hover:border-slate-200 text-slate-600 font-bold'}`}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="flex justify-between pt-6">
           <button onClick={prevQ} disabled={currentIdx === 0} className="px-6 py-2 text-slate-400 font-black uppercase text-xs disabled:opacity-0">Back</button>
           {currentIdx === ASSESSMENT_QUESTIONS.length - 1 ? (
             <button 
               onClick={() => setSubmitted(true)} 
               disabled={Object.keys(answers).length < ASSESSMENT_QUESTIONS.length}
               className="bg-green-500 text-white px-8 py-3 rounded-full font-black uppercase tracking-widest shadow-lg disabled:bg-slate-300"
             >
               Submit Prep
             </button>
           ) : (
             <button onClick={nextQ} className="bg-indigo-500 text-white px-8 py-3 rounded-full font-black uppercase tracking-widest shadow-lg">Next</button>
           )}
        </div>
      </div>
    </div>
  );
};

export default AssessmentTab;
