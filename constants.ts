
import { AssessmentQuestion, QuestStep } from './types';

export const QUEST_STEPS: QuestStep[] = [
  // SYSTEM A: IRON
  { 
    id: 1, system: 'Fe', type: 'INSTRUCTION',
    title: "System A: Iron(III)", 
    text: "Welcome! Today we study Iron(III) chloride. It starts as a clear, yellowish solution. Click Next to begin.",
  },
  { 
    id: 2, system: 'Fe', type: 'ACTION',
    title: "Step 1: Addition", 
    text: "Drag the yellow NaOH flask and drop it onto the Iron beaker to introduce hydroxide ions.", 
    targetAction: 'ADD_NAOH',
    hint: "Drag the NaOH flask from the tray to the beaker.",
  },
  { 
    id: 3, system: 'Fe', type: 'OBSERVATION',
    title: "Observation: Addition", 
    text: "Notice the local change where the liquid hits the surface.",
    observationQuestion: "What did you see immediately upon adding NaOH?",
    correctObservation: "A localized brown cloudiness or solid appeared at the point of contact.",
    feedback: "The reaction between Fe³⁺ and OH⁻ forms insoluble Iron(III) hydroxide."
  },
  { 
    id: 4, system: 'Fe', type: 'ACTION',
    title: "Step 2: Mixing", 
    text: "The reaction needs help to complete. Swirl the beaker now.", 
    targetAction: 'SWIRL',
    hint: "Click the Swirl button below.",
  },
  { 
    id: 5, system: 'Fe', type: 'OBSERVATION',
    title: "Observation: Mixed Iron", 
    text: "Examine the beaker after thorough mixing.",
    observationQuestion: "Describe the final appearance of the mixture.",
    correctObservation: "The entire solution is now cloudy with a thick brown precipitate.",
    feedback: "Fe(OH)₃ is an insoluble brown precipitate."
  },
  { 
    id: 6, system: 'Fe', type: 'ACTION',
    title: "Step 3: Stress", 
    text: "Drag the red HCl flask to the beaker to apply an acid stress.", 
    targetAction: 'ADD_HCL',
    hint: "Drop the HCl flask on the Fe beaker.",
  },
  { 
    id: 7, system: 'Fe', type: 'ACTION',
    title: "Step 4: Resolve Stress", 
    text: "Swirl the beaker to let the acid react with the precipitate.", 
    targetAction: 'SWIRL',
  },
  { 
    id: 8, system: 'Fe', type: 'OBSERVATION',
    title: "Observation: Iron Result", 
    text: "Did the equilibrium shift?",
    observationQuestion: "What happened to the brown solid?",
    correctObservation: "The brown precipitate dissolved, leaving a clear solution.",
    feedback: "Adding H⁺ removes OH⁻ from the system, shifting the equilibrium to dissolve the solid."
  },
  {
    id: 9, system: 'Fe', type: 'SYSTEM_COMPLETE',
    title: "Iron Complete",
    text: "Iron system mastered. Let's move to Copper(II).",
  },

  // SYSTEM B: COPPER
  { 
    id: 10, system: 'Cu', type: 'INSTRUCTION',
    title: "System B: Copper(II)", 
    text: "This beaker contains Copper(II) sulfate. It is pale blue. Click Next.",
  },
  { 
    id: 11, system: 'Cu', type: 'ACTION',
    title: "Step 1: Complexing", 
    text: "Drag the NH₃ (Ammonia) flask to the copper solution.", 
    targetAction: 'ADD_NH3',
  },
  { 
    id: 12, system: 'Cu', type: 'ACTION',
    title: "Step 2: Mixing", 
    text: "Swirl to form the complex ion.", 
    targetAction: 'SWIRL',
  },
  { 
    id: 13, system: 'Cu', type: 'OBSERVATION',
    title: "Observation: Copper", 
    text: "Check the color of the copper solution now.",
    observationQuestion: "How has the blue color changed?",
    correctObservation: "The solution turned from light blue to a deep blue-violet color.",
    feedback: "The tetraamminecopper(II) complex ion [Cu(NH₃)₄]²⁺ has an intense deep blue color."
  },
  { 
    id: 14, system: 'Cu', type: 'ACTION',
    title: "Step 3: Stress", 
    text: "Add 5.0 mL of HCl to 'stress' the ammonia complex.", 
    targetAction: 'ADD_HCL',
  },
  { 
    id: 15, system: 'Cu', type: 'ACTION',
    title: "Step 4: Resolve", 
    text: "Swirl to see the reversal.", 
    targetAction: 'SWIRL',
  },
  { 
    id: 16, system: 'Cu', type: 'OBSERVATION',
    title: "Observation: Copper Shift", 
    text: "Look at the color after adding acid.",
    observationQuestion: "Describe the color change.",
    correctObservation: "The deep blue color faded back to the original pale blue.",
    feedback: "Acid reacts with NH₃ to form NH₄⁺, removing ligands and shifting equilibrium back to the aqua complex."
  },
  {
    id: 17, system: 'Cu', type: 'SYSTEM_COMPLETE',
    title: "Copper Complete",
    text: "Copper complex understood. Final station: Cobalt(II).",
  },

  // SYSTEM C: COBALT
  { 
    id: 18, system: 'Co', type: 'INSTRUCTION',
    title: "System C: Cobalt(II)", 
    text: "This station uses Cobalt(II). It is pink in water. Click Next.",
  },
  { 
    id: 19, system: 'Co', type: 'ACTION',
    title: "Step 1: Ligand Swap", 
    text: "Add 5.0 mL of NH₃ to the pink cobalt beaker.", 
    targetAction: 'ADD_NH3',
  },
  { 
    id: 20, system: 'Co', type: 'ACTION',
    title: "Step 2: Mixing", 
    text: "Swirl carefully to see the two-stage change.", 
    targetAction: 'SWIRL',
  },
  { 
    id: 21, system: 'Co', type: 'OBSERVATION',
    title: "Observation: Cobalt", 
    text: "Notice the final color after swirling.",
    observationQuestion: "What color is the solution now?",
    correctObservation: "The solution is now a pale straw-yellow or brown color.",
    feedback: "The ammine complex of Cobalt(II) forms a straw-colored solution."
  },
  { 
    id: 22, system: 'Co', type: 'ACTION',
    title: "Step 3: Final Stress", 
    text: "Add 5.0 mL of HCl to the yellow solution.", 
    targetAction: 'ADD_HCL',
  },
  { 
    id: 23, system: 'Co', type: 'ACTION',
    title: "Step 4: Reversal", 
    text: "Swirl one last time.", 
    targetAction: 'SWIRL',
  },
  { 
    id: 24, system: 'Co', type: 'OBSERVATION',
    title: "Observation: Cobalt Return", 
    text: "Has the system returned to its initial state?",
    observationQuestion: "What is the final color?",
    correctObservation: "It returned to the original pink color.",
    feedback: "Ligand removal shifts the balance back to the pink aqua complex."
  },
  {
    id: 25, system: 'Co', type: 'SYSTEM_COMPLETE',
    title: "Quest Finished!",
    text: "You've successfully analyzed all systems. Time for the Assessment!",
  }
];

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 1,
    question: "After adding NaOH to FeCl₃, a brown solid forms. This means...",
    options: ["A complex ion was created", "A precipitate was formed", "The iron evaporated", "The solution became more acidic"],
    correctIndex: 1,
    explanation: "Fe(OH)₃ is an insoluble brown solid, also known as a precipitate."
  },
  {
    id: 2,
    question: "What visible change indicates the formation of the copper-ammine complex?",
    options: ["Color change from pink to yellow", "Color change from light blue to deep blue-violet", "Solution becomes cloudy with white flakes", "Solution becomes clear and colorless"],
    correctIndex: 1,
    explanation: "The [Cu(NH₃)₄]²⁺ ion has an intense deep blue color."
  },
  {
    id: 3,
    question: "In the cobalt system, what happens when HCl is added to the straw-yellow solution?",
    options: ["It turns deep blue", "It turns back to pink", "A blue precipitate forms", "It begins to boil"],
    correctIndex: 1,
    explanation: "HCl removes the NH₃ ligands, restoring the pink hexaaquacobalt(II) complex."
  },
  {
    id: 4,
    question: "True or False: At equilibrium, chemical reactions have stopped completely.",
    options: ["True", "False"],
    correctIndex: 1,
    explanation: "Equilibrium is dynamic; forward and reverse reactions occur at equal rates."
  },
  {
    id: 5,
    question: "What role does HCl play when added to the Cu-ammine system?",
    options: ["It adds more NH₃", "It removes NH₃ by forming NH₄⁺", "It acts as a ligand", "It changes the pressure"],
    correctIndex: 1,
    explanation: "HCl reacts with the basic ammonia, effectively 'removing' it from the ligand equilibrium."
  }
];
