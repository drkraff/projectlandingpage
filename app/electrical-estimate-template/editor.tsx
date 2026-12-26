"use client"

import { useRef, useState } from "react"
import { FilePlus2, Plus, Printer, RotateCcw, Trash2, Zap } from "lucide-react"
import { blank, blankLine, calculate, kitchen, money, type Estimate, type Line } from "@/lib/estimate"
import s from "./template.module.css"

type Details = Exclude<keyof Estimate, "lines">
const fields = [
  ["company", "Your business", "Company name"],
  ["contact", "Contact", "Phone or email"],
  ["customer", "Prepared for", "Customer name"],
  ["site", "Job address", "Street, city, state"],
  ["number", "Estimate number", "e.g. 1001"],
  ["date", "Date", ""],
] as const

function Sheet({ data, result }: { data: Estimate; result: ReturnType<typeof calculate> }) {
  const { rows, totals } = result
  const empty = !rows.length
  const date = data.date ? new Date(data.date + "T12:00:00").toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric",
  }) : ""
  return (
    <article className={s.paper} aria-label="Estimate preview">
      <div className={s.letterhead}>
        <strong>Estimate</strong>
        <div>
          {data.number ? <b>#{data.number}</b> : empty && <div>Estimate # __________</div>}
          <div>{date || (empty && "Date __________")}</div>
        </div>
      </div>
      <div className={s.people} data-blank={empty}>
        <div><small>From</small><b>{data.company}</b><div>{data.contact}</div></div>
        <div><small>Prepared for</small><b>{data.customer}</b><div>{data.site}</div></div>
      </div>
      {data.scope && <p className={s.note}><small>Scope of work</small>{data.scope}</p>}
      <table>
        <thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.id}>
              <td>{row.item}</td><td>{row.qty}</td>
              <td>{row.cents === null ? "—" : money(Math.round(Number(row.rate) * 100))}</td>
              <td>{row.cents === null ? "—" : money(row.cents)}</td>
            </tr>
          ))}
          {empty && Array.from({ length: 8 }, (_, i) => (
            <tr key={i}><td>&nbsp;</td><td></td><td></td><td></td></tr>
          ))}
        </tbody>
      </table>
      {totals ? (
        <div className={s.totals}>
          <p>Subtotal <span>{empty ? "__________" : money(totals.subtotal)}</span></p>
          <p>Tax {data.tax.trim() && "(" + data.tax + "%)"} <span>{empty ? "__________" : money(totals.taxCents)}</span></p>
          <p>Total <strong>{empty ? "__________" : money(totals.total)}</strong></p>
        </div>
      ) : <p role="alert" className={s.warning}>Estimate incomplete. Check the highlighted fields before printing.</p>}
      {data.exclusions && <p className={s.note}><small>Exclusions</small>{data.exclusions}</p>}
      {empty && !data.scope && <div className={s.writeIn}><small>Scope of work</small></div>}
      {empty && !data.exclusions && <div className={s.writeIn}><small>Exclusions</small></div>}
    </article>
  )
}

export function Editor() {
  const [data, setData] = useState<Estimate>(kitchen)
  const [edited, setEdited] = useState(false)
  const nextId = useRef(5)
  const result = calculate(data)

  function change(patch: Partial<Estimate>) {
    setData({ ...data, ...patch })
    setEdited(true)
  }

  function reset(value: Estimate) {
    if (edited && !window.confirm("Replace your current estimate? Your edits will be lost.")) return
    setData(value)
    setEdited(false)
  }

  function editRow(id: number, patch: Partial<Line>) {
    change({ lines: data.lines.map(line => line.id === id ? { ...line, ...patch } : line) })
  }

  function addRow() {
    const id = nextId.current++
    change({ lines: [...data.lines, blankLine(id)] })
    requestAnimationFrame(() => document.getElementById("item-" + id)?.focus())
  }

  function field(key: Details, label: string, placeholder: string) {
    const props = {
      value: data[key],
      placeholder,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        change({ [key]: e.target.value }),
    }
    return (
      <label key={key}>{label}
        {key === "scope" || key === "exclusions"
          ? <textarea {...props} rows={2} />
          : <input {...props} type={key === "date" ? "date" : "text"} />}
      </label>
    )
  }

  return (
    <div className={s.workspace}>
      <section className={s.editor} aria-label="Estimate editor">
        <div className={s.actions}>
          <button onClick={() => reset(blank)}><FilePlus2 size={17} />Start blank</button>
          <button onClick={() => reset(kitchen)}><RotateCcw size={16} />Load kitchen example</button>
        </div>
        <p className={s.hint}>The example uses fictional prices. Edits stay on this page and clear on reload.</p>
        <h2>Line items</h2>
        <div className={s.columns} aria-hidden="true">
          <span>Item or service</span><span>Qty</span><span>Rate ($)</span><span>Amount</span>
        </div>
        {data.lines.map((line, index) => {
          const row = result.rows.find(row => row.id === line.id)
          const invalid = row?.cents === null
          const n = index + 1
          return (
            <div key={line.id} className={s.row} data-invalid={invalid}>
              <input id={"item-" + line.id} aria-label={"Item " + n} placeholder="Item or service"
                value={line.item} onChange={e => editRow(line.id, { item: e.target.value })} />
              <small className={s.mobileLabel} aria-hidden="true">Qty</small>
              <small className={s.mobileLabel} aria-hidden="true">Rate ($)</small>
              <small className={s.mobileLabel} aria-hidden="true">Amount</small>
              <input aria-label={"Quantity " + n} inputMode="decimal" placeholder="Qty"
                value={line.qty} onChange={e => editRow(line.id, { qty: e.target.value })} />
              <input aria-label={"Rate in dollars " + n} inputMode="decimal" placeholder="Rate"
                value={line.rate} onChange={e => editRow(line.id, { rate: e.target.value })} />
              <span>{row?.cents == null ? "—" : money(row.cents)}</span>
              <button aria-label={"Remove item " + n} onClick={() => {
                change({ lines: data.lines.length === 1 ? [blankLine(line.id)] : data.lines.filter(l => l.id !== line.id) })
              }}><Trash2 size={16} /></button>
              {invalid && <p>Enter an item, a quantity from 0.001 to 9,999.999 and a price from 0 to 999,999.99 in dollars.</p>}
            </div>
          )
        })}
        <button className={s.add} onClick={addRow}><Plus size={18} /> Add item</button>
        <div className={s.tax}>
          <label htmlFor="tax">Tax rate (%)<span>Optional, applied to the full subtotal</span></label>
          <input id="tax" value={data.tax} placeholder="0" inputMode="decimal" aria-invalid={result.invalidTax}
            onChange={e => change({ tax: e.target.value })} />
        </div>
        {result.invalidTax && <p className={s.error}>Use 0 to 100 with up to four decimal places.</p>}
        <h2>Job details</h2>
        <div className={s.fields}>{fields.map(([key, label, hint]) => field(key, label, hint))}</div>
        {field("scope", "Scope of work", "What will you install, replace or repair?")}
        {field("exclusions", "Exclusions", "What is outside this estimate?")}
        <a className={s.mobile} href="#estimate-preview">
          <span aria-live="polite">{result.totals ? "Total " + money(result.totals.total) : "Check entries"}</span>
          <span>{result.rows.length ? "Preview & print ↓" : "Print blank form ↓"}</span>
        </a>
      </section>
      <div id="estimate-preview" className={s.preview}>
        <div className={s.caption}><Zap size={16} fill="currentColor" />Customer preview</div>
        <Sheet data={data} result={result} />
        <button className={s.print} disabled={!result.totals} onClick={() => window.print()}>
          <Printer size={19} />Print or save PDF
        </button>
        <p className={s.hint}>Choose “Save as PDF” in your print dialog. Turn off browser headers and footers for a clean copy.</p>
      </div>

    </div>
  )
}
