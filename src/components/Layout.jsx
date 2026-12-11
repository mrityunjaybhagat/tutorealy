import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { SITE } from '../data.js'

const links = [
  ['/', 'Home'], ['/about', 'About Us'], ['/register', 'Registration'], ['/classroom', 'Class Room'], ['/contact', 'Contact'],
]

export default function Layout() {
  const { pathname, hash } = useLocation()
  const [open, setOpen] = useState(false)

  // scroll to section (#id) or top on route change, then run reveal animations
  useEffect(() => {
    setOpen(false)
    if (hash) document.querySelector(hash)?.scrollIntoView()
    else window.scrollTo(0, 0)
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { threshold: 0.15 }
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname, hash])

  return (
    <>
      <header>
        <div className="wrap nav">
          <Link to="/" className="logo"><img src="/logo.png" alt="TUTÖREALY" /></Link>
          <ul className={open ? 'open' : ''}>
            {links.map(([to, label]) => (
              <li key={to}><NavLink to={to} end>{label}</NavLink></li>
            ))}
            <li><Link to="/#videos">Videos</Link></li>
          </ul>
          <Link className="btn sm" to="/login">Student Login</Link>
          <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
        </div>
      </header>
      <main><Outlet /></main>
      <footer>
        <div className="wrap foot">
          <div>
            <span className="tile"><img src="/logo.png" alt="TUTÖREALY" /></span>
            <p>{SITE.tagline}: an all-in-one online coaching platform.</p><p>{SITE.office}<br />Registered: {SITE.registered}<br />📞 {SITE.phone}</p>
          </div>
          <div><b>Explore</b>{links.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}</div>
          <div><b>Legal</b><Link to="/login">Student Login</Link><a href="#">Privacy Policy</a><a href="#">Terms</a><a href="#">Refund Policy</a></div>
        </div>
        <div className="wrap copy">© 2026 Tutorealy. All rights reserved.</div>
      </footer>
    </>
  )
}
