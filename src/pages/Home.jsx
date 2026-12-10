import { Link } from 'react-router-dom'
import CounterStat from '../components/CounterStat.jsx'
import Videos from '../components/Videos.jsx'

const programs = [
  ['📚', 'Complete Syllabus', 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.'],
  ['🧪', 'Foundation Prep', 'Excepteur sint occaecat cupidatat non proident, sunt in culpa.'],
  ['🏛️', 'Govt. Exam Readiness', 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem.'],
  ['🤖', 'AI & Skills', 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit.'],
]
const steps = [
  ['Video Classes', 'Short, animated chapter videos so students arrive prepared.'],
  ['Live Classes', 'Real-time discussion with teachers to clear every doubt.'],
  ['Printed Notes', 'Quis autem vel eum iure reprehenderit qui in ea voluptate.'],
  ['Mock Tests', 'Daily and monthly tests to track steady progress.'],
]
const teachers = [
  ['👩‍🏫', 'Mathematics', 'M.Sc. · 12 years. Lorem ipsum dolor sit amet consectetur.'],
  ['👨‍🏫', 'Physics', 'M.Sc. · 10 years. Adipiscing elit sed do eiusmod tempor.'],
  ['👩‍🔬', 'Chemistry', 'M.Tech · 8 years. Incididunt ut labore et dolore magna.'],
  ['👨‍💻', 'Biology', 'M.Sc. · 9 years. Aliqua ut enim ad minim veniam.'],
]
const results = [
  ['“Lorem ipsum dolor sit amet, the live classes cleared all my doubts.”', 'Class 9 · City', '33%', '82%'],
  ['“Consectetur adipiscing elit, smart notes made revision easy.”', 'Class 7 · City', '42%', '78%'],
  ['“Sed do eiusmod tempor, daily tests kept me on track.”', 'Class 10 · City', '60%', '90%'],
  ['“Ut labore et dolore, mentors guided me every step.”', 'Class 8 · City', '55%', '86%'],
]
const faqs = [
  ['What is the app and how does it help?', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.'],
  ['Can I use it on multiple devices?', 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.'],
  ['Is early competitive exam coaching available?', 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.'],
  ['How do I log in?', 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit.'],
]

export default function Home() {
  return (<>
    <section className="hero"><div className="wrap hero-grid">
      <div>
        <span className="eyebrow">Online coaching · Classes 7–12</span>
        <h1>Lorem ipsum <span>dolor sit</span> amet for every home.</h1>
        <p>Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore. Smart, structured and syllabus-mapped learning in your own language.</p>
        <div className="chips"><b>Board One</b><b>Board Two</b><b>Board Three</b><b>Medium A / B</b></div>
        <Link className="btn" to="/contact">Book a Free Session</Link>{' '}
        <a className="btn alt" href="#method">See How It Works</a>
      </div>
      <div style={{ position: 'relative' }}>
        <div className="phone"><div className="float a">🎥 Video Class</div><div className="float b">✅ Daily Test</div>
          <div className="scr"><h3 style={{ color: '#fff', margin: 0 }}>Chapter 04</h3><i /><i /><i /></div></div>
      </div>
    </div></section>

    <section id="programs"><div className="wrap">
      <div className="center reveal"><span className="eyebrow">Programs</span><h2>Start preparing. Excel in your exam.</h2><p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.</p></div>
      <div className="grid g4">{programs.map(([i, t, d]) => <div key={t} className="card reveal"><div className="ico">{i}</div><h3>{t}</h3><p>{d}</p></div>)}</div>
    </div></section>

    <section id="method" className="alt"><div className="wrap">
      <div className="center reveal"><span className="eyebrow">Our Method</span><h2>Step by step – learn smarter</h2><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p></div>
      <div className="steps">{steps.map(([t, d]) => <div key={t} className="step reveal"><h3>{t}</h3><p>{d}</p></div>)}</div>
    </div></section>

    <Videos />

    <section><div className="wrap">
      <div className="center reveal"><span className="eyebrow">Why It Works</span><h2>Traditional vs. our classroom</h2></div>
      <div className="compare">
        <div className="bad reveal"><h3>❌ Traditional</h3><ul><li>No preparation before class</li><li>Limited time to grasp topics</li><li>Doubts remain unanswered</li><li>Subjects grow harder over time</li></ul></div>
        <div className="good reveal"><h3>✅ Our Method</h3><ul><li>Video pre-learning before class</li><li>Doubts found and solved early</li><li>Daily tests measure progress</li><li>Personal mentor support</li></ul></div>
      </div>
    </div></section>

    <section className="stats"><div className="wrap grid">
      <CounterStat to={600} suffix="K+" label="Registered users" />
      <CounterStat to={120} label="Expert teachers" />
      <CounterStat to={38} suffix="K+" label="Reviews" />
      <div><b>4.8★</b><span>Average rating</span></div>
    </div></section>

    <section id="teachers"><div className="wrap">
      <div className="center reveal"><span className="eyebrow">Our Mentors</span><h2>Experts who teach with heart</h2><p>Replace these cards with real teacher photos and bios.</p></div>
      <div className="grid g4">{teachers.map(([i, s, d]) => <div key={s} className="card teacher reveal"><div className="ph">{i}</div><small>{s}</small><h3>Teacher Name</h3><p>{d}</p></div>)}</div>
    </div></section>

    <section id="results" className="alt"><div className="wrap">
      <div className="center reveal"><span className="eyebrow">Success Stories</span><h2>See how learning changed</h2></div>
      <div className="scroller">{results.map(([q, c, a, b]) => <div key={q} className="card"><p className="quote">{q}</p><h3>Student Name</h3><small>{c}</small><div className="score"><s>{a}</s>→<em>{b}</em></div></div>)}</div>
    </div></section>

    <section id="faq"><div className="wrap" style={{ maxWidth: 780 }}>
      <div className="center reveal"><span className="eyebrow">FAQ</span><h2>Questions? Answers.</h2></div>
      {faqs.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
    </div></section>

    <section className="cta"><div className="wrap center-cta">
      <h2>Your child’s success starts here</h2>
      <p>Talk to a mentor for clear, personalised guidance for Classes 7–12.</p>
      <Link className="btn alt" to="/contact">Book Free Video Counselling</Link>
    </div></section>
  </>)
}
