import { useRef, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import FloatingHearts from '../components/FloatingHearts'
import styles from './Home.module.css'

import homeImg from '../assets/home.png'

const MAX_FLEE = 3

function getRandomPosition(btnRef) {
  const margin = 20
  const vw = window.innerWidth
  const vh = window.innerHeight
  const bw = btnRef.current ? btnRef.current.offsetWidth : 100
  const bh = btnRef.current ? btnRef.current.offsetHeight : 48
  const x = margin + Math.random() * Math.max(0, vw - bw - margin * 2)
  const y = margin + Math.random() * Math.max(0, vh - bh - margin * 2)
  return { x, y }
}

const fleeMessages = [
  'No 🙈',
  'stop it 😤',
  'I SAID NO 😠',
]

function Home() {
  const navigate = useNavigate()
  const noRef = useRef(null)
  const fleeCount = useRef(0)
  const [noPos, setNoPos] = useState(null)
  const [isFixed, setIsFixed] = useState(false)
  const [noLabel, setNoLabel] = useState(fleeMessages[0])

  const flee = useCallback(() => {
    if (fleeCount.current >= MAX_FLEE) return
    fleeCount.current += 1
    setNoLabel(fleeMessages[Math.min(fleeCount.current, fleeMessages.length - 1)])
    setIsFixed(true)
    setNoPos(getRandomPosition(noRef))
  }, [])

  const handleMouseMove = useCallback((e) => {
    if (fleeCount.current >= MAX_FLEE || !noRef.current) return
    const rect = noRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    if (Math.hypot(e.clientX - cx, e.clientY - cy) < 140) flee()
  }, [flee])

  const handleTouchMove = useCallback((e) => {
    if (fleeCount.current >= MAX_FLEE || !noRef.current) return
    const t = e.touches[0]
    const rect = noRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    if (Math.hypot(t.clientX - cx, t.clientY - cy) < 160) flee()
  }, [flee])

  const handleNoClick = () => {
    if (fleeCount.current < MAX_FLEE) {
      flee()
    } else {
      navigate('/no')
    }
  }

  const noStyle = isFixed && noPos
    ? { position: 'fixed', left: noPos.x, top: noPos.y, zIndex: 999 }
    : {}

  return (
    <div
      className={styles.page}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
    >
      <FloatingHearts />
      <div className={styles.card}>
        <p className={styles.eyebrow}>📢 urgent announcement from your biggest fan</p>
        <h1 className={styles.title}>Will you be my Valentine? 💕</h1>
        <p className={styles.sub}>
          I practiced asking this 47 times in the mirror 🪞<br />
          please don't say no my heart is already on the floor 🫠
        </p>
        <div className={styles.imageWrapper}>
          <img src={homeImg} alt="Valentine's question" className={styles.image} />
        </div>
        <p className={styles.caption}>← that's me trying to look casual rn 😅</p>
        <div className={styles.buttons}>
          <button className={styles.btnYes} onClick={() => navigate('/yes')}>
            Yes 💖
          </button>
          <button
            ref={noRef}
            className={styles.btnNo}
            style={noStyle}
            onClick={handleNoClick}
          >
            {noLabel}
          </button>
        </div>
        <p className={styles.hint}>
          {fleeCount.current < MAX_FLEE
            ? '(psst... the No button is a little shy 👀)'
            : '(fine, you found it 😭 but pleaseee pick Yes)'}
        </p>
      </div>
    </div>
  )
}

export default Home
