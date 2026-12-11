import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const nav = useNavigate()
  const [id, setId] = useState('')
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    if (!id.trim() || !pw) return setErr('Enter your login ID and password')
    // TODO: replace with a real call, e.g. POST /api/login → token. This demo accepts any credentials.
    sessionStorage.setItem('tr_user', id.trim())
    nav('/classroom')
  }

  return (
    <section className="page-hero" style={{ minHeight: '70vh' }}><div className="wrap" style={{ maxWidth: 460 }}>
      <form className="card form" onSubmit={submit} noValidate>
        <h3>Student login</h3>
        <p>Use the login ID and password you received after registration.</p>
        {err && <em style={{ display: 'block', marginBottom: 12 }}>{err}</em>}
        <label>Login ID<input value={id} onChange={(e) => setId(e.target.value)} autoComplete="username" /></label>
        <label>Password<input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" /></label>
        <button className="btn" type="submit" style={{ width: '100%' }}>Login</button>
      </form>
    </div></section>
  )
}
