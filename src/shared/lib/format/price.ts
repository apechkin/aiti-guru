export interface FormattedPrice {
  integer: string
  decimal: string
}

export function formatPrice(price: number): FormattedPrice {
  const intPart = Math.floor(price)
  const decPart = Math.round((price - intPart) * 100)

  const parts = intPart.toString().split('')
  const withSpaces: string[] = []
  parts.forEach((digit, idx) => {
    const pos = parts.length - idx
    if (pos % 3 === 0 && idx !== 0) withSpaces.push(' ')
    withSpaces.push(digit)
  })

  return {
    integer: withSpaces.join(''),
    decimal: String(decPart).padStart(2, '0'),
  }
}
