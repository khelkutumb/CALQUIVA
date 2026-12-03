export function percentage(value: number, total: number): number {
  if (!Number.isFinite(value) || !Number.isFinite(total) || total === 0) {
    throw new Error('Enter valid numbers and make sure the total is not zero.')
  }
  return (value / total) * 100
}

export function discountPrice(price: number, discountPercent: number): number {
  if (!Number.isFinite(price) || !Number.isFinite(discountPercent) || price < 0 || discountPercent < 0 || discountPercent > 100) {
    throw new Error('Enter a non-negative price and a discount between 0 and 100.')
  }
  return price * (1 - discountPercent / 100)
}

export function calculateEmi(principal: number, annualRatePercent: number, months: number): number {
  if (!Number.isFinite(principal) || !Number.isFinite(annualRatePercent) || !Number.isInteger(months) || principal <= 0 || annualRatePercent < 0 || months <= 0) {
    throw new Error('Enter a positive loan amount, non-negative interest rate and whole number of months.')
  }
  const monthlyRate = annualRatePercent / 1200
  if (monthlyRate === 0) return principal / months
  const factor = (1 + monthlyRate) ** months
  return (principal * monthlyRate * factor) / (factor - 1)
}
