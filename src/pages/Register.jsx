import { useState } from 'react'
import { Link } from 'react-router-dom'
import { COURSES } from '../data.js'

const empty = { student: '', guardian: '', phone: '', email: '', course: '', lang: '', district: '' }
const labels = ['Registration Form', 'Fees Pay & Submit', 'Login ID & Password']

export default function Register() {
  const [step, setStep] = useState(1)
  const [f, setF] = useState(empty)
  const [err, setErr] = useState({})
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const next = (e) => {
    e.preventDefault()
    const x = {}
    if (!f.student.trim()) x.student = 'Enter the student’s name'
    if (!/^[0-9+\-\s]{10,15}$/.test(f.phone.trim())) x.phone = 'Enter a valid mobile number'
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) x.email = 'Enter a valid email'
    if (!f.course) x.course = 'Select a course'
    if (!f.lang) x.lang = 'Select a language'
    setErr(x)
    if (!Object.keys(x).length) setStep(2)
  }

  const pay = async () => {
    setBusy(true)
    // TODO: 1) POST the form to your REST API, 2) open your payment gateway (Razorpay/PhonePe etc.)
    // 3) after payment is verified, the server creates the login ID & password and sends it by SMS/email.
    await new Promise((r) => setTimeout(r, 800))
    setBusy(false); setStep(3)
  }

  return (<>
    <section className="page-hero"><div className="wrap">
      <span className="eyebrow">Registration</span>
      <h1>Join Tutorealy today.</h1>
      <p>Fill the form, pay the fee and submit. You will get your login ID and password for the classroom.</p>
    </div></section>

    <section><div className="wrap" style={{ maxWidth: 720 }}>
      <ol className="stepper">{labels.map((l, i) => <li key={l} className={step > i + 1 ? 'done' : step === i + 1 ? 'on' : ''}><span>{i + 1}</span>{l}</li>)}</ol>

      {step === 1 && <form className="card form" onSubmit={next} noValidate>
        <h3>Student details</h3>
        <label>Student name<input value={f.student} onChange={set('student')} />{err.student && <em>{err.student}</em>}</label>
        <label>Parent / guardian name (optional)<input value={f.guardian} onChange={set('guardian')} /></label>
        <label>Mobile number<input value={f.phone} onChange={set('phone')} inputMode="tel" />{err.phone && <em>{err.phone}</em>}</label>
        <label>Email (optional)<input type="email" value={f.email} onChange={set('email')} />{err.email && <em>{err.email}</em>}</label>
        <label>Course<select value={f.course} onChange={set('course')}><option value="">Select course</option>{COURSES.map(([, t]) => <option key={t}>{t}</option>)}</select>{err.course && <em>{err.course}</em>}</label>
        <label>Preferred language<select value={f.lang} onChange={set('lang')}><option value="">Select language</option><option>Bengali</option><option>English</option><option>Hindi</option></select>{err.lang && <em>{err.lang}</em>}</label>
        <label>District (optional)<input value={f.district} onChange={set('district')} /></label>
        <button className="btn" type="submit">Continue to fees</button>
      </form>}

      {step === 2 && <div className="card form">
        <h3>Fees pay &amp; submit</h3>
        <div className="summary">
          <p><b>Student:</b> {f.student}</p><p><b>Course:</b> {f.course}</p><p><b>Language:</b> {f.lang}</p>
          <p className="fee"><b>Course fee:</b> ₹ — (set the fee for each course)</p>
        </div>
        <p>Payment options (UPI, card, net banking) will appear here once the payment gateway is connected.</p>
        <button className="btn alt" onClick={pay} disabled={busy}>{busy ? 'Processing…' : 'Pay & submit'}</button>{' '}
        <button className="btn ghost" onClick={() => setStep(1)}>Back</button>
      </div>}

      {step === 3 && <div className="card form center-card">
        <div className="ico big">🎉</div>
        <h3>Registration submitted</h3>
        <p>Your login ID and password will be sent to {f.phone || 'your mobile number'} after the payment is verified.</p>
        <Link className="btn" to="/login">Go to Student Login</Link>
      </div>}
    </div></section>
  </>)
}
