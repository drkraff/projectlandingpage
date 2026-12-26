import assert from "node:assert/strict"
import { test } from "node:test"
import { blank, blankLine, kitchen, calculate, money } from "./estimate.ts"

test("matches the published kitchen walkthrough and recalculates edited quantities", () => {
  assert.deepEqual(calculate(kitchen).totals, { subtotal: 112500, taxCents: 9281, total: 121781 })
  const lines = kitchen.lines.map(row => row.id === 1 ? { ...row, qty: "8" } : row)
  assert.deepEqual(calculate({ ...kitchen, lines }).totals, { subtotal: 129500, taxCents: 10684, total: 140184 })
})

test("blank rows are printable, incomplete or invalid lines never yield a total", () => {
  assert.equal(calculate(blank).rows.length, 0)
  assert.equal(calculate({ ...kitchen, lines: [...kitchen.lines, blankLine(5)] }).totals?.total, 121781)
  for (const patch of [{ item: " " }, { qty: "0" }, { qty: "-1" }, { rate: "" }, { rate: "5.999" },
    { rate: "1e3" }, { qty: "10000" }, { qty: "0.0001" }, { rate: "1000000" }]) {
    assert.equal(calculate({ ...kitchen, lines: [{ ...kitchen.lines[0], ...patch }] }).totals, null)
  }
})

test("rounds half cents per line, allows free items and applies optional tax once", () => {
  const lines = ["0.05", "0.05", "0"].map((rate, id) => ({ id, item: "Labor", qty: ".5", rate }))
  assert.equal(calculate({ ...blank, lines }).totals?.total, 6)
  assert.equal(calculate({ ...blank, lines, tax: "8.3334" }).totals?.total, 7)
  for (const tax of ["-1", "100.01", "1.2.3", "8.12345"]) {
    assert.equal(calculate({ ...kitchen, tax }).totals, null)
  }
  assert.equal(money(121781), "$1,217.81")
})
