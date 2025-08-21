export function computeRiskHeat(i: Record<string, number>) {
  const high = i.risksHigh ?? 5
  const med = i.risksMedium ?? 10
  const changeOrderImpact = (i.changeOrders ?? 15)
  const highRiskCount = high

  const cells = [
    { x: 1, y: 1, v: 2 },
    { x: 2, y: 2, v: 6 },
    { x: 3, y: 3, v: 10 },
    { x: 4, y: 4, v: 14 },
    { x: 5, y: 5, v: 20 }
  ]

  return { highRiskCount, changeOrderImpact, cells }
}
