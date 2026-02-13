
import React, { useState, useEffect } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { QUEST_STEPS } from '../constants';

interface QuestPopupProps {
  stepIdx: number;
  onAdvance: () => void;
  onGoToAssessment: () => void;
}

const QuestPopup: React.FC<QuestPopupProps> = ({ stepIdx, onAdvance, onGoToAssessment }) => {
  const current = QUEST_STEPS[stepIdx];
  const [observationText, setObservationText] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  useEffect(() => {
    setObservationText('');
    setShowFeedback(false);
    setAiError(null);
  }, [stepIdx]);

  if (!current) return null;

  const isObservation = current.type === 'OBSERVATION';
  const isComplete = current.type === 'SYSTEM_COMPLETE';
  const isInstruction = current.type === 'INSTRUCTION';

  const validateObservation = async () => {
    if (observationText.trim().length < 3) return;

    setIsValidating(true);
    setAiError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Evaluate a chemistry student's observation in a pre-lab virtual simulation.
          Context: Studying equilibrium and Le Châtelier's principle.
          System: ${current.system}. 
          Current Task: ${current.title}. 
          Task Description: ${current.text}.
          Theoretically expected outcome: ${current.correctObservation}.
          Student input: "${observationText}".
          
          Instructions: 
          1. Determine if the student's observation is scientifically consistent with the expected outcome.
          2. It is okay if they use simple phrases.
          3. Only respond in JSON format.
          4. If incorrect, provide helpful, scientific feedback explaining what they should have looked for. 
          5. DO NOT use generic phrases like "excellent" or "very good". 
          6. If correct, provide a brief scientific confirmation of why the observation is accurate.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              correct: { type: Type.BOOLEAN },
              feedback: { type: Type.STRING }
            },
            required: ["correct", "feedback"]
          }
        }
      });

      const result = JSON.parse(response.text || '{}');
      if (result.correct) {
        setShowFeedback(true);
        // We replace the default feedback from constants with AI's tailored feedback
        current.feedback = result.feedback;
      } else {
        setAiError(result.feedback);
      }
    } catch (err) {
      console.error("AI Validation Error:", err);
      // Fallback if AI fails: simple length check
      if (observationText.trim().length > 5) {
        setShowFeedback(true);
      } else {
        setAiError("Please provide a more descriptive observation.");
      }
    } finally {
      setIsValidating(false);
    }
  };

  return (
    <div className="bg-indigo-700 text-white rounded-[2rem] shadow-2xl border-4 border-indigo-500 relative overflow-hidden flex flex-col z-40">
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/30 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      
      <div className="px-6 pt-5 pb-5 relative z-10 flex flex-col space-y-4">
        <div className="flex justify-between items-center border-b border-indigo-500 pb-2">
          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-indigo-200">
            Training Step {stepIdx + 1}
          </span>
          {current.type === 'ACTION' && (
            <span className="text-[9px] bg-amber-400 text-amber-900 px-2 py-0.5 rounded-full font-black uppercase tracking-wider animate-pulse">
              Bench Action
            </span>
          )}
        </div>

        <div className="space-y-2">
          <h2 className="text-[11px] font-black uppercase tracking-widest text-amber-300 drop-shadow-sm">
            {current.title}
          </h2>
          <p className="text-sm md:text-base font-bold leading-tight text-white">
            {current.text}
          </p>
        </div>

        {isInstruction && (
          <button 
            onClick={(e) => { e.stopPropagation(); onAdvance(); }}
            className="bg-white text-indigo-700 w-full py-3.5 rounded-xl font-black uppercase tracking-widest shadow-lg hover:bg-slate-50 transition-all active:scale-95 text-xs"
          >
            Start Task ➡️
          </button>
        )}

        {isObservation && !showFeedback && (
          <div className="space-y-3 mt-1">
            <div className="bg-indigo-900/40 p-3 rounded-xl border border-indigo-500/50">
              <label className="text-[10px] font-black uppercase tracking-widest text-indigo-200 block mb-2">
                Q: {current.observationQuestion}
              </label>
              <textarea 
                value={observationText}
                onChange={(e) => setObservationText(e.target.value)}
                placeholder="What occurred in the beaker? (e.g., 'solid formed')"
                className="w-full p-3 bg-indigo-800 border-2 border-indigo-500 rounded-lg text-xs font-bold outline-none h-24 placeholder:text-indigo-400 focus:border-white transition-colors resize-none shadow-inner"
              />
            </div>
            
            {aiError && (
              <div className="bg-rose-500/20 border border-rose-400 p-3 rounded-xl text-[10px] font-bold text-rose-100 italic animate-in fade-in slide-in-from-top-1">
                ⚠️ {aiError}
              </div>
            )}

            <button 
              onClick={validateObservation}
              disabled={observationText.trim().length < 3 || isValidating}
              className="bg-amber-400 text-amber-900 w-full py-3.5 rounded-xl font-black uppercase tracking-widest shadow-lg disabled:opacity-40 disabled:grayscale hover:bg-amber-300 transition-all active:scale-95 text-xs flex items-center justify-center space-x-2"
            >
              {isValidating ? (
                <>
                  <div className="w-4 h-4 border-2 border-amber-900/30 border-t-amber-900 rounded-full animate-spin" />
                  <span>Checking...</span>
                </>
              ) : (
                <span>Confirm Observation</span>
              )}
            </button>
          </div>
        )}

        {showFeedback && (
          <div className="mt-1 p-5 bg-indigo-800/90 rounded-xl border-2 border-indigo-400 space-y-4 animate-in fade-in slide-in-from-bottom-2">
            <div className="space-y-1">
              <span className="text-[8px] font-black uppercase text-indigo-300 tracking-wider">Validation Confirmed</span>
              <p className="text-[11px] font-bold text-indigo-50 leading-snug">
                {current.feedback}
              </p>
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); onAdvance(); }}
              className="bg-white text-indigo-700 w-full py-3.5 rounded-xl font-black uppercase tracking-widest shadow-lg hover:bg-indigo-50 transition-all active:scale-95 text-xs"
            >
              Next Step ➡️
            </button>
          </div>
        )}

        {isComplete && (
          <button 
            onClick={(e) => { e.stopPropagation(); onAdvance(); }}
            className="bg-amber-400 text-amber-900 w-full py-4 rounded-xl font-black uppercase tracking-widest shadow-xl hover:bg-amber-300 transition-all mt-2 active:scale-95 text-xs"
          >
            {stepIdx === QUEST_STEPS.length - 1 ? 'Go to Assessment 🎯' : 'Proceed 🧪'}
          </button>
        )}

        {current.hint && current.type === 'ACTION' && !isObservation && (
          <div className="bg-indigo-900/30 p-3 rounded-xl text-[9px] font-bold border border-indigo-500/50 flex items-start space-x-2.5 mt-1 shadow-inner">
            <span className="text-base leading-none shrink-0">🎓</span>
            <span className="text-indigo-100 leading-tight italic">{current.hint}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestPopup;
