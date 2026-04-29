import { MOCK_TRUTH_RESULTS } from "./mock-data";

export type TruthTier = "established" | "measured" | "contested" | "opinion" | "unsupported";

export interface TruthResult {
  sentence: string;
  tier: TruthTier;
  label: string;
  confidence: number;
  explanation: string;
}

const TIER_LABELS: Record<TruthTier, string> = {
  established: "Established Fact",
  measured: "Measured",
  contested: "Contested",
  opinion: "Opinion",
  unsupported: "Unsupported Claim",
};

const MOCK_EXPLANATIONS: Record<TruthTier, string[]> = {
  established: [
    "This statement is supported by extensive peer-reviewed research and scientific consensus.",
    "Multiple independent sources confirm this as an established fact.",
    "This is a well-documented fact verified by authoritative institutions.",
  ],
  measured: [
    "This claim has moderate support but some nuance or caveats apply.",
    "Generally accepted but with some scholarly debate on specifics.",
    "Supported by evidence though the exact figures may vary by source.",
  ],
  contested: [
    "This claim is actively debated among experts with evidence on both sides.",
    "Some studies support this while others contradict it — the science is unsettled.",
    "Contested in academic literature; more research is needed.",
  ],
  opinion: [
    "This is a subjective statement that reflects personal values or preferences.",
    "This represents a viewpoint rather than a verifiable fact.",
    "This is an opinion that cannot be objectively verified as true or false.",
  ],
  unsupported: [
    "No credible evidence supports this claim; it contradicts established research.",
    "This claim has been investigated and found to lack scientific support.",
    "Multiple authoritative sources have debunked this claim.",
  ],
};

function getRandomTier(): TruthTier {
  const tiers: TruthTier[] = ["established", "measured", "contested", "opinion", "unsupported"];
  const weights = [0.25, 0.2, 0.2, 0.15, 0.2];
  const rand = Math.random();
  let cumulative = 0;
  for (let i = 0; i < tiers.length; i++) {
    cumulative += weights[i];
    if (rand < cumulative) return tiers[i];
  }
  return "contested";
}

function getRandomConfidence(tier: TruthTier): number {
  const ranges: Record<TruthTier, [number, number]> = {
    established: [88, 99],
    measured: [70, 88],
    contested: [55, 75],
    opinion: [75, 92],
    unsupported: [82, 98],
  };
  const [min, max] = ranges[tier];
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export async function analyzeTruth(text: string): Promise<TruthResult[]> {
  // Simulate async processing
  await new Promise((r) => setTimeout(r, 1800));

  // Split into sentences
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 10);

  if (sentences.length === 0) return [];

  // Check if the text matches our sample — return pre-defined results
  const sampleSentences = MOCK_TRUTH_RESULTS.map((r) => r.sentence);
  const matchCount = sentences.filter((s) =>
    sampleSentences.some((ss) => ss.toLowerCase().includes(s.toLowerCase().slice(0, 20)))
  ).length;

  if (matchCount >= 3) {
    return MOCK_TRUTH_RESULTS;
  }

  // Generate mock results for arbitrary input
  return sentences.map((sentence) => {
    const tier = getRandomTier();
    const confidence = getRandomConfidence(tier);
    const explanations = MOCK_EXPLANATIONS[tier];
    const explanation = explanations[Math.floor(Math.random() * explanations.length)];
    return {
      sentence,
      tier,
      label: TIER_LABELS[tier],
      confidence,
      explanation,
    };
  });
}
