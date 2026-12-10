import { Link } from 'react-router-dom'
import CounterStat from '../components/CounterStat.jsx'

const values = [
  ['🎯', 'Clarity', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.'],
  ['🤝', 'Care', 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.'],
  ['🚀', 'Growth', 'Duis aute irure dolor in reprehenderit in voluptate velit esse.'],
  ['🔍', 'Honesty', 'Excepteur sint occaecat cupidatat non proident, sunt in culpa.'],
]
const timeline = [
  ['2020', 'Lorem ipsum dolor sit amet – the first classes begin.'],
  ['2022', 'Consectetur adipiscing elit – the mobile app launches.'],
  ['2024', 'Sed do eiusmod tempor – printed notes and mock tests added.'],
  ['2026', 'Ut labore et dolore – learners across multiple states.'],
]
const team = [['👩‍💼', 'Founder Name', 'Founder & CEO'], ['👨‍💼', 'Co-founder Name', 'Academics Head'], ['👩‍💻', 'Team Member', 'Product Lead'], ['👨‍🎨', 'Team Member', 'Design Lead']]

export default function About() {
  return (<>
    <section className="page-hero"><div className="wrap">
      <span className="eyebrow">About Us</span>
      <h1>We make good teaching reach every home.</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
    </div></section>

    <section><div className="wrap two">
      <div className="reveal"><span className="eyebrow">Our Story</span><h2>Where we started</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
        <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.</p></div>
      <div className="story-img reveal">🏫</div>
    </div></section>

    <section className="alt"><div className="wrap grid g3">
      <div className="card reveal"><div className="ico">🌟</div><h3>Our Mission</h3><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p></div>
      <div className="card reveal"><div className="ico">🔭</div><h3>Our Vision</h3><p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.</p></div>
      <div className="card reveal"><div className="ico">💡</div><h3>Our Approach</h3><p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.</p></div>
    </div></section>

    <section><div className="wrap">
      <div className="center reveal"><span className="eyebrow">What We Believe</span><h2>Our values</h2></div>
      <div className="grid g4">{values.map(([i, t, d]) => <div key={t} className="card reveal"><div className="ico">{i}</div><h3>{t}</h3><p>{d}</p></div>)}</div>
    </div></section>

    <section className="alt"><div className="wrap" style={{ maxWidth: 760 }}>
      <div className="center reveal"><span className="eyebrow">Our Journey</span><h2>Milestones</h2></div>
      <div className="tl">{timeline.map(([y, t]) => <div key={y} className="tl-item reveal"><b>{y}</b><p>{t}</p></div>)}</div>
    </div></section>

    <section className="stats"><div className="wrap grid">
      <CounterStat to={600} suffix="K+" label="Registered users" />
      <CounterStat to={120} label="Expert teachers" />
      <CounterStat to={38} suffix="K+" label="Reviews" />
      <CounterStat to={5} suffix="+" label="Years of teaching" />
    </div></section>

    <section><div className="wrap">
      <div className="center reveal"><span className="eyebrow">The People</span><h2>Meet the team</h2><p>Replace with real photos and names.</p></div>
      <div className="grid g4">{team.map(([i, n, r]) => <div key={n} className="card teacher reveal"><div className="ph">{i}</div><small>{r}</small><h3>{n}</h3><p>Lorem ipsum dolor sit amet consectetur.</p></div>)}</div>
    </div></section>

    <section className="cta"><div className="wrap center-cta">
      <h2>Want to know more?</h2><p>Talk to our team – we are happy to help.</p>
      <Link className="btn alt" to="/contact">Contact Us</Link>
    </div></section>
  </>)
}
