/** Text of a slider value: `decimals` places, and a true minus sign for negatives (positives stay plain, `-0` becomes `0`). */
export function formatNumber(value: number, decimals: number) {
  const text = Math.abs(value).toFixed(decimals)
  const isZero = Number(text) === 0
  if (value < 0 && !isZero) return `−${text}`
  return text
}
