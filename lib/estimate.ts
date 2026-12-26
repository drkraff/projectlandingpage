export type Line = { id: number; item: string; qty: string; rate: string }

export const blankLine = (id: number): Line => ({ id, item: "", qty: "", rate: "" })

export const blank = {
  company: "", contact: "", customer: "", site: "", number: "", date: "",
  scope: "", exclusions: "", tax: "", lines: [blankLine(1)],
}

export type Estimate = typeof blank

export const kitchen: Estimate = {
  ...blank,
  company: "Reyes Electric",
  number: "1042",
  scope: "Install recessed lighting and GFCI outlets in the kitchen.",
  exclusions: "Drywall repair and painting.",
  tax: "8.25",
  lines: [
    { id: 1, item: "Recessed lights", qty: "6", rate: "85" },
    { id: 2, item: "GFCI outlets", qty: "3", rate: "60" },
    { id: 3, item: "Labor (hours)", qty: "3", rate: "95" },
    { id: 4, item: "Materials", qty: "1", rate: "150" },
  ],
}

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })
export const money = (cents: number) => dollars.format(cents / 100)

// Parse decimal strings directly. No floating point dollar arithmetic.
function scaled(value: string, precision: number, limit: number) {
  const input = value.trim()
  if (!/^(?:\d+\.?\d*|\.\d+)$/.test(input)) return null
  const [whole, fraction = ""] = input.split(".")
  if (fraction.length > precision) return null
  const units = Number(whole + fraction.padEnd(precision, "0"))
  return units <= limit ? units : null
}

function lineAmount(line: Line) {
  const qty = scaled(line.qty, 3, 9_999_999)
  const rate = scaled(line.rate, 2, 99_999_999)
  if (!qty || rate === null || !line.item.trim()) return null
  // Round each line to cents, half up.
  return Math.floor((qty * rate + 500) / 1000)
}

export function calculate({ lines, tax }: Estimate) {
  const rows = lines
    .filter(line => line.item.trim() || line.qty.trim() || line.rate.trim())
    .map(line => ({ ...line, cents: lineAmount(line) }))
  const taxRate = scaled(tax.trim() || "0", 4, 1_000_000)
  const invalid = rows.some(row => row.cents === null) || taxRate === null
  const subtotal = rows.reduce((sum, row) => sum + (row.cents ?? 0), 0)
  // Keep the intermediate multiplication exact for large subtotals.
  const taxCents = Number((BigInt(subtotal) * BigInt(taxRate ?? 0) + BigInt(500000)) / BigInt(1000000))
  return {
    rows,
    invalidTax: taxRate === null,
    totals: invalid ? null : { subtotal, taxCents, total: subtotal + taxCents },
  }
}
