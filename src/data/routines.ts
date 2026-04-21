export interface Routine {
    id: number;
    title: string;
    category: string;
    duration: string;
    description: string;
    steps: string[];
    whyItHelps: string;
}

export const ROUTINES: Routine[] = [
     // ── PART 1: Foundation & Awareness (Routines 1-9) ──
    { 
        id: 1, 
        title: "Metacognitive Awareness Check ", 
        category: "Foundation", duration: "2-5 min", 
        description: "Observe your thinking in real-time",
        steps: ["Pause", "Ask: What am i thinking?", "Note any emotions/biases"], 
        whyItHelps: "Builds the internal observer" 
    },
    {
        id: 2,
        title: "Trigger Recognition Scan",
        category: "Foundation & Awareness",
        duration: "1-3 min",
        description: "Spot when you're on mental autopilot",
        steps: [
          "Scan for common triggers (stress, stuck feeling, old solutions)",
          "Ask: 'Am I reacting emotionally or using familiar patterns?'",
          "If yes → pause and switch to deliberate mode",
        ],
        whyItHelps: "Gives you cognitive control so emotional hijacking doesn't ruin decisions",
      },
      {
        id: 3,
        title: "Outside View Analysis",
        category: "Foundation & Awareness",
        duration: "3-5 min",
        description: "Use base rates instead of your unique situation",
        steps: [
          "Ask: 'What typically happens in situations like this?'",
          "Recall or quickly search 3-5 real-world averages",
          "Adjust your prediction accordingly",
        ],
        whyItHelps: "Kills planning fallacy and overconfidence by grounding you in data",
      },
      {
        id: 4,
        title: "Premortem Exercise",
        category: "Foundation & Awareness",
        duration: "5-8 min",
        description: "Imagine your plan has already failed and work backwards",
        steps: [
          "Assume the plan failed spectacularly",
          "List 3-5 reasons why it failed",
          "Fix the biggest risks in your actual plan",
        ],
        whyItHelps: "Reveals blind spots before they become problems",
      },
      {
        id: 5,
        title: "Consider the Opposite",
        category: "Foundation & Awareness",
        duration: "3-5 min",
        description: "Stress-test your opinions",
        steps: [
          "Write your current strong opinion",
          "Generate 3 strong arguments for the opposite view",
          "Re-evaluate your confidence",
        ],
        whyItHelps: "Reduces confirmation bias and builds intellectual humility",
      },
      {
        id: 6,
        title: "Intellectual Empathy Practice",
        category: "Foundation & Awareness",
        duration: "4-6 min",
        description: "Deeply understand a viewpoint you disagree with",
        steps: [
          "Pick a conflicting opinion you heard today",
          "Articulate the other side's logic without judgment",
          "Find the reasonable part of their position",
        ],
        whyItHelps: "Improves cognitive flexibility and reduces bias blind spots",
      },
      {
        id: 7,
        title: "Cognitive Reappraisal Reframe",
        category: "Foundation & Awareness",
        duration: "2-4 min",
        description: "Turn threats into puzzles",
        steps: [
          "Notice a stressful situation",
          "Reframe: 'This is not a threat — it's a puzzle to solve'",
          "Notice how your energy shifts",
        ],
        whyItHelps: "Prevents emotional hijacking and activates curiosity instead of fight-or-flight",
      },
      {
        id: 8,
        title: "Temporal Distancing Shift",
        category: "Foundation & Awareness",
        duration: "2-4 min",
        description: "Zoom out 10 years or from another culture",
        steps: [
          "Feel strong emotion about a situation",
          "Ask: 'How will I feel about this in 10 years?'",
          "Or: 'How would someone from 100 years ago see this?'",
        ],
        whyItHelps: "Reduces emotional intensity and restores clear thinking",
      },
      {
        id: 9,
        title: "Red Team Self-Analysis",
        category: "Foundation & Awareness",
        duration: "5-8 min",
        description: "Attack your own plan like a critic",
        steps: [
          "Write your current plan or opinion",
          "List every possible flaw and counter-argument",
          "Strengthen or revise the plan",
        ],
        whyItHelps: "Defeats self-serving bias and makes your thinking bulletproof",
      },
    
      // ── PART 2: Advanced Tools & Mental Models (Routines 10-18) ──
      {
        id: 10,
        title: "Base-Rate + Reference-Class Check",
        category: "Advanced Tools & Mental Models",
        duration: "3-5 min",
        description: "Calibrate predictions with real-world data",
        steps: [
          "Identify similar past projects/decisions",
          "Ask: 'What is the average outcome?'",
          "Adjust your estimate up or down",
        ],
        whyItHelps: "Destroys overconfidence and planning fallacy",
      },
      {
        id: 11,
        title: "Weighted Scoring Decision Framework",
        category: "Advanced Tools & Mental Models",
        duration: "5-8 min",
        description: "Make complex choices systematically",
        steps: [
          "List 4-6 decision criteria",
          "Give each a weight (total 100%)",
          "Score every option 1-10 and calculate totals",
        ],
        whyItHelps: "Replaces gut feel with objective leverage thinking",
      },
      {
        id: 12,
        title: "Expected-Value Quick Calc",
        category: "Advanced Tools & Mental Models",
        duration: "4-6 min",
        description: "Quantify uncertain opportunities",
        steps: [
          "List 3-5 possible outcomes",
          "Assign rough probability and payoff",
          "Calculate expected value (probability × payoff)",
        ],
        whyItHelps: "Trains true probabilistic thinking",
      },
      {
        id: 13,
        title: "Incentives & Social-Proof Scanner",
        category: "Advanced Tools & Mental Models",
        duration: "2-4 min",
        description: "Decode why people (including you) act",
        steps: [
          "Ask: 'What is actually being rewarded here?'",
          "Ask: 'Am I copying what others are doing?'",
        ],
        whyItHelps: "Prevents manipulation and herd behavior",
      },
      {
        id: 14,
        title: "Feedback-Loop & Leverage-Point Audit",
        category: "Advanced Tools & Mental Models",
        duration: "8-10 min",
        description: "Find the highest-leverage spot in any system",
        steps: [
          "Map one recurring problem as a feedback loop",
          "Identify leverage points (environment, rules, identity)",
          "Change ONE small thing at the highest leverage point",
        ],
        whyItHelps: "Creates compound results instead of linear effort",
      },
      {
        id: 15,
        title: "First-Principles Breakdown (3-Step)",
        category: "Advanced Tools & Mental Models",
        duration: "10-12 min",
        description: "Break problems down to fundamentals and rebuild",
        steps: [
          "List every assumption and ask 'Is this a law or convention?'",
          "Break into basic components (physics, needs, materials)",
          "Rebuild a new solution from scratch",
        ],
        whyItHelps: "Creates breakthrough solutions like Musk & Bezos",
      },
      {
        id: 16,
        title: "Mental Simulation Drill",
        category: "Advanced Tools & Mental Models",
        duration: "4-6 min",
        description: "Run future scenarios in your mind",
        steps: [
          "Close eyes and play a 2-minute movie of the situation",
          "Include best case, worst case, and surprises",
          "Note what you would do differently",
        ],
        whyItHelps: "Builds optionality and prepares you for uncertainty",
      },
      {
        id: 17,
        title: "Stress-Inoculation Micro-Practice",
        category: "Advanced Tools & Mental Models",
        duration: "5-10 min",
        description: "Train under artificial pressure",
        steps: [
            "Pick a skill you need under pressure",
      "Add stress (timer, plank, loud music, etc.)",
      "Practice while maintaining clear thinking",
    ],
    whyItHelps: "Keeps your brain analytical when real stress hits",
  },
  {
    id: 18,
    title: "Calibrated Confidence Statement",
    category: "Advanced Tools & Mental Models",
    duration: "30 sec",
    description: "End every decision with a confidence number",
    steps: [
      "After any conclusion, write: 'I am __% confident because…'",
      "Review weekly to see your actual accuracy",
    ],
    whyItHelps: "Builds intellectual humility and accurate self-assessment",
  },
];