export function computeReadiness(i: Record<string, number>) {
  const d = i.dataMaturity ?? 5
  const p = i.processMaturity ?? 5
  const s = i.staffTraining ?? 5
  const score = ((d * 0.4 + p * 0.3 + s * 0.3) / 10) * 100
  return { readinessScore: Math.round(score) }
}
