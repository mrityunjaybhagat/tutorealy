import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Videos from '../components/Videos.jsx'

const tabs = ['Suggestions', 'Spoken English', 'Class Room', 'Partner Channels']
const suggestions = [
  ['📝', 'Madhyamik Last-minute Suggestion', 'Class 10 · All subjects'],
  ['📚', 'Higher Secondary Last-minute Suggestion', 'Class 12 · All subjects'],
]
const live = [
  ['Spoken English · Batch A', 'Mon, Wed, Fri · 6:00 PM'],
  ['Madhyamik Revision', 'Sat · 4:00 PM'],
]
const partners = ['Partner Channel One', 'Partner Channel Two', 'Partner Channel Three']

export default function Classroom() {
  const nav = useNavigate()
  const user = sessionStorage.getItem('tr_user')
  const [tab, setTab] = useState(tabs[0])
  if (!user) return <Navigate to="/login" replace />

  return (<>
    <section className="page-hero"><div className="wrap">
      <span className="eyebrow">Student Area</span>
      <h1>Welcome, {user}</h1>
      <p>Your suggestions, Spoken English videos, classroom and partner links are here.</p>
      <button className="btn ghost" onClick={() => { sessionStorage.removeItem('tr_user'); nav('/') }}>Logout</button>
    </div></section>

    <section style={{ paddingTop: 40 }}><div className="wrap">
      <div className="ctabs">{tabs.map((t) => <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}</div>

      {tab === 'Suggestions' && <div className="grid g3">{suggestions.map(([i, t, d]) =>
        <div key={t} className="card"><div className="ico">{i}</div><h3>{t}</h3><p>{d}</p><a className="btn sm" href="#">Open suggestion</a></div>)}</div>}

      {tab === 'Spoken English' && <div className="inner-vid"><Videos only="Spoken English" id="spoken" title="Spoken English classes" /></div>}

      {tab === 'Class Room' && <div className="grid g3">{live.map(([t, d]) =>
        <div key={t} className="card"><div className="ico">🎓</div><h3>{t}</h3><p>{d}</p><a className="btn alt sm" href="#">Join class</a></div>)}</div>}

      {tab === 'Partner Channels' && <div className="grid g3">{partners.map((p) =>
        <a key={p} href="#" className="card partner"><div className="ico">🏫</div><h3>{p}</h3><p>Open institute channel →</p></a>)}</div>}
    </div></section>
  </>)
}
