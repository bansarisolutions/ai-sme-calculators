export function computeEarnedValue(i: Record<string, number>) {
  const pv = i.pv ?? 50000
  const ev = i.ev ?? 45000
  const ac = i.ac ?? 48000

  const cpi = ev / Math.max(ac, 1)
  const spi = ev / Math.max(pv, 1)
  const varianceCost = ev - ac
  const varianceSchedule = ev - pv

  return { cpi, spi, varianceCost, varianceSchedule, pv, ev, ac }
}
