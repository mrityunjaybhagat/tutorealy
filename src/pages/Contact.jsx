import { useState } from 'react'
import { SITE } from '../data.js'

const info = [
  ['📍', 'Office Address', SITE.office],
  ['🏢', 'Registered Address', SITE.registered],
  ['📞', 'Contact No.', <a href={'tel:+91' + SITE.phone}>{SITE.phone}</a>],
  ['✉️', 'Email', SITE.email],
]
const empty = { name: '', phone: '', email: '', cls: '', message: '' }

export default function Contact() {
  const [f, setF] = useState(empty)
  const [err, setErr] = useState({})
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    const x = {}
    if (!f.name.trim()) x.name = 'Enter your name'
    if (!/^[0-9+\-\s]{10,15}$/.test(f.phone.trim())) x.phone = 'Enter a valid mobile number'
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) x.email = 'Enter a valid email'
    if (!f.cls) x.cls = 'Select a class'
    setErr(x)
    if (Object.keys(x).length) return
    // TODO: connect your REST API here, e.g.
    // await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) })
    setSent(true); setF(empty)
  }

  return (<>
    <section className="page-hero"><div className="wrap">
      <span className="eyebrow">Contact</span>
      <h1>Let’s talk about your child’s learning.</h1>
      <p>Fill in the form and a mentor will call you back. Prefer to reach us directly? Use the details below.</p>
    </div></section>

    <section><div className="wrap contact-grid">
      <form className="card form reveal" onSubmit={submit} noValidate>
        <h3>Book a free counselling session</h3>
        {sent && <div className="ok">Thank you – we will call you shortly.</div>}
        <label>Parent name<input value={f.name} onChange={set('name')} placeholder="Your name" />{err.name && <em>{err.name}</em>}</label>
        <label>Mobile number<input value={f.phone} onChange={set('phone')} inputMode="tel" placeholder="+91 00000 00000" />{err.phone && <em>{err.phone}</em>}</label>
        <label>Email (optional)<input value={f.email} onChange={set('email')} type="email" placeholder="you@example.com" />{err.email && <em>{err.email}</em>}</label>
        <label>Student’s class
          <select value={f.cls} onChange={set('cls')}><option value="">Select class</option>{[7, 8, 9, 10, 11, 12].map((c) => <option key={c}>Class {c}</option>)}</select>
          {err.cls && <em>{err.cls}</em>}</label>
        <label>Message (optional)<textarea rows="4" value={f.message} onChange={set('message')} placeholder="Tell us what you need" /></label>
        <button className="btn" type="submit">Request a call back</button>
      </form>

      <div className="side">
        {info.map(([i, t, d]) => <div key={t} className="card info reveal"><div className="ico">{i}</div><div><h3>{t}</h3><p>{d}</p></div></div>)}
        <div className="map reveal">🗺️ Map placeholder – embed Google Maps here</div>
      </div>
    </div></section>
  </>)
}
