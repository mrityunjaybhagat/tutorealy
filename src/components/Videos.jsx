import { useState } from 'react'
const videos = [
  { t: 'Madhyamik Suggestion · Lorem ipsum dolor sit amet', name: 'Madhyamik Suggestion', sub: 'Suggestions · Class 10', c: 'Suggestions', d: '12:40', i: '📝', src: '' },
  { t: 'Higher Secondary Suggestion · Consectetur adipiscing elit', name: 'HS Suggestion', sub: 'Suggestions · Class 12', c: 'Suggestions', d: '10:15', i: '📚', src: '' },
  { t: 'Spoken English · Lesson 01 · Greetings', name: 'Spoken English: Lesson 1', sub: 'Spoken English · Beginner', c: 'Spoken English', d: '08:30', i: '🗣️', src: '' },
  { t: 'Spoken English · Lesson 02 · Daily conversation', name: 'Spoken English: Lesson 2', sub: 'Spoken English · Beginner', c: 'Spoken English', d: '09:05', i: '💬', src: '' },
]
const allTabs = ['All', 'Suggestions', 'Spoken English']

// Set `src` on a video to a YouTube/Vimeo embed URL or an .mp4 link to play it in the player.
export default function Videos({ only, id = 'videos', title = 'Watch. Learn. Repeat.' }) {
  const [tab, setTab] = useState(only || 'All')
  const pool = only ? videos.filter((v) => v.c === only) : videos
  const [cur, setCur] = useState(pool[0])
  const [playing, setPlaying] = useState(false)
  const list = pool.filter((v) => tab === 'All' || v.c === tab)
  const isFile = cur.src.endsWith('.mp4')
  return (
    <section className="vid" id={id}><div className="wrap">
      <div className="center reveal"><span className="eyebrow">Video Classes</span><h2>{title}</h2>
        <p>Exam suggestions and Spoken English classes. Replace these placeholders with your real videos.</p></div>
      {!only && <div className="vtabs">{allTabs.map((t) => <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}</div>}
      <div className="vgrid reveal">
        <div className="player">
          {playing && cur.src ? (isFile
            ? <video src={cur.src} controls autoPlay />
            : <iframe src={cur.src} title={cur.name} allow="autoplay; fullscreen" allowFullScreen />)
            : <>
              <button className="play" aria-label="Play video" onClick={() => setPlaying(true)} />
              <div className="cap"><h3>{cur.t}</h3><div className="bar"><i /></div></div>
            </>}
        </div>
        <div className="plist">
          {list.map((v) => (
            <button key={v.name} className={'vi' + (v === cur ? ' on' : '')} onClick={() => { setCur(v); setPlaying(false) }}>
              <span className="th">{v.i}<em>{v.d}</em></span>
              <span><b>{v.name}</b><small>{v.sub}</small></span>
            </button>
          ))}
        </div>
      </div>
    </div></section>
  )
}
