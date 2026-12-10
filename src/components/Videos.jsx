import { useState } from 'react'
const videos = [
  { t: 'Chapter 01 · Lorem ipsum dolor sit amet', name: 'Algebra Basics', sub: 'Maths · Class 9', c: 'Maths', d: '12:40', i: '➗', src: '' },
  { t: 'Chapter 02 · Consectetur adipiscing elit', name: 'Motion & Force', sub: 'Science · Class 9', c: 'Science', d: '09:15', i: '🔬', src: '' },
  { t: 'Chapter 03 · Sed do eiusmod tempor', name: 'Tenses Made Easy', sub: 'English · Class 8', c: 'English', d: '08:30', i: '📖', src: '' },
  { t: 'Chapter 04 · Ut labore et dolore magna', name: 'Our Environment', sub: 'Social Science · Class 7', c: 'Social Science', d: '11:05', i: '🌍', src: '' },
]
const tabs = ['All', 'Maths', 'Science', 'English', 'Social Science']

// Set `src` on a video above to a YouTube/Vimeo embed URL or an mp4 link to play it in the player.
export default function Videos() {
  const [tab, setTab] = useState('All')
  const [cur, setCur] = useState(videos[0])
  const [playing, setPlaying] = useState(false)
  const list = videos.filter((v) => tab === 'All' || v.c === tab)
  const isFile = cur.src.endsWith('.mp4')
  return (
    <section className="vid" id="videos"><div className="wrap">
      <div className="center reveal"><span className="eyebrow">Video Classes</span><h2>Watch. Learn. Repeat.</h2>
        <p>Short, animated lessons for every chapter. Replace these placeholders with your real videos.</p></div>
      <div className="vtabs">{tabs.map((t) => <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}</div>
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
