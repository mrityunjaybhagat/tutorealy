import { Link } from 'react-router-dom'
import CounterStat from '../components/CounterStat.jsx'
import Videos from '../components/Videos.jsx'
import { SITE, COURSES } from '../data.js'

const steps = [
  ['Fill the Registration Form', 'Enter the student’s details and choose a course.'],
  ['Pay Fees & Submit', 'Pay the course fee online and submit the form.'],
  ['Get Login ID & Password', 'Receive your login details to enter the classroom.'],
  ['Start Learning', 'Watch videos, read suggestions and join the classroom.'],
]
const partners = ['Partner One', 'Partner Two', 'Partner Three', 'Partner Four']
const faqs = [
  ['What is Tutorealy?', 'Tutorealy School & Career Guide is an all-in-one online coaching platform for school students and career seekers, available in your own language.'],
  ['How do I register?', 'Fill the registration form, pay the course fee and submit. You then receive your login ID and password.'],
  ['What can I watch after logging in?', 'Exam suggestions for Madhyamik and Higher Secondary, Spoken English class videos, the classroom and our institute channel partner links.'],
  ['Which courses are available?', 'Madhyamik & Higher Secondary suggestions, Spoken English, JEE, NEET, UPSC & BCS, AMFI & IRDA, Nursing, Engineering, Air Hostess & Hotel Management, AI and skill courses.'],
  ['How can I contact you?', `Call ${SITE.phone} or visit us at ${SITE.office}.`],
]

export default function Home() {
  return (<>
    <section className="hero"><div className="wrap hero-grid">
      <div>
        <span className="eyebrow">{SITE.tagline}</span>
        <h1>Global learning standards in online coaching, <span>in your own language.</span></h1>
        <p>Tutorealy is an all-in-one online coaching platform: quality education and professional training at highly affordable costs for every student in West Bengal.</p>
        <div className="chips"><b>Madhyamik</b><b>Higher Secondary</b><b>Spoken English</b><b>Career Courses</b></div>
        <Link className="btn" to="/register">Register Now</Link>{' '}
        <a className="btn alt" href="#programs">View Courses</a>
      </div>
      <div style={{ position: 'relative' }}>
        <div className="phone"><div className="float a">🎥 Video Class</div><div className="float b">📝 Suggestions</div>
          <div className="scr"><h3 style={{ color: '#fff', margin: 0 }}>Spoken English</h3><i /><i /><i /></div></div>
      </div>
    </div></section>

    <section id="programs"><div className="wrap">
      <div className="center reveal"><span className="eyebrow">Courses</span><h2>Everything you need to succeed</h2><p>From school exams to professional careers, learn with one platform.</p></div>
      <div className="grid g4">{COURSES.map(([i, t, d]) => <div key={t} className="card reveal"><div className="ico">{i}</div><h3>{t}</h3><p>{d}</p></div>)}</div>
    </div></section>

    <section id="method" className="alt"><div className="wrap">
      <div className="center reveal"><span className="eyebrow">How to Join</span><h2>Start in four simple steps</h2></div>
      <div className="steps">{steps.map(([t, d]) => <div key={t} className="step reveal"><h3>{t}</h3><p>{d}</p></div>)}</div>
      <div className="center" style={{ marginTop: 36, marginBottom: 0 }}><Link className="btn" to="/register">Register Now</Link></div>
    </div></section>

    <Videos />

    <section className="mission"><div className="wrap center-cta reveal">
      <span className="eyebrow">Our Mission</span>
      <h2>Quality education, affordable for every student</h2>
      <p>{SITE.mission}</p>
    </div></section>

    <section className="stats"><div className="wrap grid">
      <CounterStat to={600} suffix="K+" label="Registered users" />
      <CounterStat to={120} label="Expert teachers" />
      <CounterStat to={38} suffix="K+" label="Reviews" />
      <div><b>4.8★</b><span>Average rating</span></div>
    </div></section>

    <section id="partners"><div className="wrap">
      <div className="center reveal"><span className="eyebrow">Institute Channel Partners</span><h2>Our partners</h2><p>Students can open our institute channel partner links after login.</p></div>
      <div className="grid g4">{partners.map((p) => <a key={p} href="#" className="card partner reveal"><div className="ico">🏫</div><h3>{p}</h3><p>Visit channel →</p></a>)}</div>
    </div></section>

    <section id="faq" className="alt"><div className="wrap" style={{ maxWidth: 780 }}>
      <div className="center reveal"><span className="eyebrow">FAQ</span><h2>Questions? Answers.</h2></div>
      {faqs.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
    </div></section>

    <section className="cta"><div className="wrap center-cta">
      <h2>Your success starts here</h2>
      <p>Register today and get your login ID and password after fee payment.</p>
      <Link className="btn alt" to="/register">Register Now</Link>
    </div></section>
  </>)
}
