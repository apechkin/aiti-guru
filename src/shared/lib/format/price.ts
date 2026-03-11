export function formatPrice(price: number): string {
  const parts = Math.floor(price).toString().split('')
  const withSpaces: string[] = []
  parts.forEach((digit, idx) => {
    const pos = parts.length - idx
    if (pos % 3 === 0 && idx !== 0) withSpaces.push(' ')
    withSpaces.push(digit)
  })
  return withSpaces.join('') + ',00'
}
