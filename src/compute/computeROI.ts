export type ROIInputs = {
  laborRate: number
  hoursSavedPerMonth: number
  licenseCostPerMonth: number
  baselineErrorRatePct: number
  errorCostPerIncident: number
  incidentsPerMonth: number
  errorReductionPct: number
  pilotMonths: number
}

export type ROIResults = {
  laborSavingsPerMonth: number
  errorSavingsPerMonth: number
  grossMonthlyValue: number
  netMonthlyBenefit: number
  annualNetBenefit: number
  roiPercent: number
  paybackMonths: number
  monthlySavings: number[]
  monthlyCost: number[]
}

export function computeROI(i: ROIInputs): ROIResults {
  const laborSavingsPerMonth = i.hoursSavedPerMonth * i.laborRate
  const errorSavingsPerMonth = i.incidentsPerMonth * i.errorCostPerIncident * (i.errorReductionPct / 100)
  const grossMonthlyValue = laborSavingsPerMonth + errorSavingsPerMonth
  const netMonthlyBenefit = grossMonthlyValue - i.licenseCostPerMonth
  const annualNetBenefit = netMonthlyBenefit * 12
  const roiPercent = (annualNetBenefit / Math.max(i.licenseCostPerMonth * 12, 1)) * 100
  const paybackMonths = (i.licenseCostPerMonth * i.pilotMonths) / Math.max(netMonthlyBenefit, 1)
  const monthlySavings = Array.from({ length: i.pilotMonths }, () => netMonthlyBenefit)
  const monthlyCost = Array.from({ length: i.pilotMonths }, () => i.licenseCostPerMonth)

  return { laborSavingsPerMonth, errorSavingsPerMonth, grossMonthlyValue, netMonthlyBenefit, annualNetBenefit, roiPercent, paybackMonths, monthlySavings, monthlyCost }
}

export const fmtCurrency = (n: number, currency: string = 'USD') =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(n)
export const fmtPercent = (n: number) => `${(Math.round(n * 100) / 100).toFixed(2)}%`
export const fmtNumber = (n: number) => new Intl.NumberFormat('en-US').format(Math.round(n))
