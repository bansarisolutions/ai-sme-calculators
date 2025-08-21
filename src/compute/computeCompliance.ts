export function computeCompliance(i: Record<string, number>) {
  const penaltyRate = i.penaltyRate ?? 5000
  const violationsPerYear = i.violationsPerYear ?? 10
  const reductionPct = (i.reductionPct ?? 30) / 100

  const avoidedViolations = violationsPerYear * reductionPct
  const avoidedCosts = avoidedViolations * penaltyRate
  const hoursSaved = avoidedViolations * 5 // placeholder assumption
  const riskReduction = reductionPct * 100

  return { avoidedCosts, hoursSaved, riskReduction }
}
