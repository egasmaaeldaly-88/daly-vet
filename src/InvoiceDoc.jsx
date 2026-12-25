import { QRCodeSVG } from 'qrcode.react'
import { Paw, Brand } from './ui.jsx'
import { findService, invoiceAmounts, money2 } from './services.js'
import { tx, invoiceQrPayload, docNo } from './utils.js'

/** Printable simplified-invoice / credit-note sheet. DEMO ONLY: a sample layout for review, not an official tax invoice. */
export default function InvoiceDoc({ t, lang, visit, kind, clinicInfo, onBack }) {
  const d = t.invoice.doc
  const credit = kind === 'credit'
  const sign = credit ? -1 : 1
  const at = credit ? visit.creditNote.at : visit.closedAt
  const no = credit ? docNo('CN', visit.creditNote.no) : docNo('INV', visit.invoiceNo)
  const items = visit.items ?? []
  const { subtotal, vat, total } = invoiceAmounts(items)
  const qr = invoiceQrPayload({ seller: clinicInfo.name, vatNo: clinicInfo.vatNo, time: at, total: sign * total, vat: sign * vat })
  const when = new Date(at).toLocaleString(lang === 'ar' ? 'ar-SA-u-ca-gregory' : 'en-GB')
  return (
    <div className="space-y-4">
      <div className="no-print flex flex-wrap gap-3">
        <button type="button" onClick={onBack} className="rounded-xl border border-line px-4 py-2.5 font-semibold hover:bg-sunk">{d.back}</button>
        <button type="button" onClick={() => window.print()} className="rounded-xl bg-brand px-4 py-2.5 font-semibold text-brand-ink hover:opacity-90">{d.print}</button>
      </div>
      <article className="mx-auto max-w-2xl rounded-2xl border border-line bg-card p-8">
        <header className="flex items-start justify-between gap-3 border-b border-line pb-4">
          <div className="flex items-center gap-2 text-brand"><Paw className="h-7 w-7" /><Brand brand={t.brand} product={t.product} /></div>
          <div className="text-end text-sm">
            <div className="font-semibold">{clinicInfo.name}</div>
            <div className="text-muted">{d.vatNo}: <span dir="ltr">{clinicInfo.vatNo}</span></div>
            <div className="text-muted">{clinicInfo.address}</div>
          </div>
        </header>
        <h1 className="mt-5 text-2xl font-bold">{credit ? d.credit : d.invoice}</h1>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
          <div><dt className="text-muted">{d.no}</dt><dd className="font-medium" dir="ltr">{no}</dd></div>
          <div><dt className="text-muted">{d.dateTime}</dt><dd className="font-medium">{when}</dd></div>
          <div><dt className="text-muted">{credit ? d.ref : d.payment}</dt><dd className="font-medium" dir={credit ? 'ltr' : undefined}>{credit ? docNo('INV', visit.invoiceNo) : t.invoice.pay[visit.payment ?? 'cash']}</dd></div>
        </dl>
        <p className="mt-2 text-sm text-muted">{tx(visit.name, lang)} · {t.species[visit.species]}</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[24rem] text-sm">
            <thead><tr>
              <th scope="col" className="p-2 text-start font-medium">{t.invoice.service}</th>
              <th scope="col" className="p-2 text-center font-medium">{t.invoice.qty}</th>
              <th scope="col" className="p-2 text-center font-medium">{t.invoice.price}</th>
              <th scope="col" className="p-2 text-center font-medium">{t.invoice.lineTotal}</th>
            </tr></thead>
            <tbody>
              {items.map((i) => (
                <tr key={i.id} className="border-t border-line">
                  <th scope="row" className="p-2 text-start font-normal">{tx(findService(i.serviceId)?.name, lang)}</th>
                  <td className="p-2 text-center">{i.qty}</td>
                  <td className="p-2 text-center">{money2(sign * i.price, lang)}</td>
                  <td className="p-2 text-center">{money2(sign * i.qty * i.price, lang)}</td>
                </tr>
              ))}
              <tr className="border-t-2 border-line"><th scope="row" colSpan={3} className="p-2 text-start font-normal">{d.subtotal}</th><td className="p-2 text-center">{money2(sign * subtotal, lang)}</td></tr>
              <tr><th scope="row" colSpan={3} className="p-2 text-start font-normal">{d.vat}</th><td className="p-2 text-center">{money2(sign * vat, lang)}</td></tr>
              <tr className="font-semibold"><th scope="row" colSpan={3} className="p-2 text-start">{d.total}</th><td className="p-2 text-center text-brand">{money2(sign * total, lang)}</td></tr>
            </tbody>
          </table>
        </div>
        <div className="mt-6 flex items-end justify-between gap-4">
          <QRCodeSVG value={qr} size={112} />
          <p className="max-w-xs text-xs text-muted">{d.sample}</p>
        </div>
      </article>
    </div>
  )
}
