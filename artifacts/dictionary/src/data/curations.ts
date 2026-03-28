export interface Curation {
  id: string;
  title: string;
  description: string;
  image: string;
  words: string[];
}

export const CURATIONS: Curation[] = [
  {
    id: "science",
    title: "The Rhetoric of Science",
    description: "Precise vocabulary from the world of scientific inquiry and research.",
    image: "/curation-1.png",
    words: [
      "hypothesis", "empirical", "axiom", "synthesis", "paradigm", "theorem",
      "catalyst", "entropy", "trajectory", "quantum", "variable", "inference",
      "magnitude", "velocity", "molecule", "chromosome", "ecosystem", "biodiversity",
      "atom", "nucleus", "radiation", "mutation", "organism", "phenomenon",
      "laboratory", "experiment", "observation", "analysis", "correlation",
      "evolution", "gravity", "momentum", "photosynthesis", "reaction", "spectrum",
      "viscosity", "calibration", "oscillation", "differentiation", "isotope",
      "absorption", "deduction",
    ],
  },
  {
    id: "philosophy",
    title: "Classical Philosophy",
    description: "Foundational concepts from the history of philosophical thought.",
    image: "/inspirational-desk.png",
    words: [
      "dialectic", "epistemology", "ontology", "metaphysics", "empiricism",
      "rationalism", "virtue", "ethics", "aesthetics", "phenomenology",
      "hermeneutics", "pragmatism", "solipsism", "syllogism", "logos", "ethos",
      "pathos", "rhetoric", "paradox", "consciousness", "perception", "cognition",
      "existence", "essence", "substance", "causality", "determinism", "morality",
      "justice", "liberty", "equality", "truth", "knowledge", "belief", "reason",
      "logic", "argument", "premise", "conclusion", "validity", "soundness",
      "deduction", "induction", "abstraction", "conception", "judgment", "intuition",
      "imagination", "memory", "identity", "mind", "soul", "spirit", "reality",
      "appearance", "representation", "interpretation", "meaning", "language",
      "symbol", "narrative", "ideology", "discourse", "objectivity", "subjectivity",
      "relativism", "universalism", "humanism", "skepticism", "stoicism",
      "democracy", "sovereignty", "autonomy", "alienation", "transcendence",
      "conscience", "theology", "mysticism", "fatalism", "nihilism",
      "existentialism", "dualism", "monism", "idealism", "metaphor", "analogy",
    ],
  },
];
