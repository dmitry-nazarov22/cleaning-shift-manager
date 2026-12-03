import { useEffect, useRef } from 'react'
import type { Shift } from '../domain/models'

export function ReplacementPanel({ shift, onClose }: { shift: Shift; onClose: () => void }) {
  const closeButton = useRef<HTMLButtonElement>(null)
  useEffect(() => { closeButton.current?.focus() }, [])
  return <section className="replacement-panel" aria-label="Sijaisen valinta" onKeyDown={event => { if (event.key === 'Escape') onClose() }}>
    <div className="panel-heading"><p className="eyebrow">Sijaisen valinta</p><button ref={closeButton} className="quiet" onClick={onClose} aria-label="Sulje sijaisen valinta">Sulje ×</button></div>
    <h2>{shift.site}</h2><p>{shift.start}–{shift.end} · 4.12.2026</p>
    <div className="panel-placeholder"><span className="badge warning">Tulossa</span><h3>Sopiva tekijä, oikeaan vuoroon.</h3><p>Saatavuuden, päällekkäisyyksien ja työkuorman tarkistus toteutetaan seuraavaksi.</p></div>
    <button className="primary" disabled>Vahvista sijainen</button>
  </section>
}
