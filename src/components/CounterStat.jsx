import { useEffect, useState } from 'react'
export default function CounterStat({ to, suffix = '', label }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const step = Math.max(1, Math.ceil(to / 50))
    const id = setInterval(() => setN((v) => { const x = Math.min(to, v + step); if (x >= to) clearInterval(id); return x }), 30)
    return () => clearInterval(id)
  }, [to])
  return <div><b>{n}{suffix}</b><span>{label}</span></div>
}
