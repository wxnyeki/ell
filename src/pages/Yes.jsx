import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FloatingHearts from '../components/FloatingHearts'
import styles from './Yes.module.css'
import { globalAudio } from '../App'

import yesImg from '../assets/yes.png'
import song from '../assets/song.mp3'

function Yes() {
  const navigate = useNavigate()
  const [clicked, setClicked] = useState(false)

  const handleNext = () => {
    if (clicked) return
    setClicked(true)

    const audio = globalAudio.ref?.current
    if (audio) {
      audio.src = song
      audio.volume = 1
      audio.loop = true
      audio.play().catch(() => {})
    }

    setTimeout(() => navigate('/final'), 900)
  }

  return (
    <div className={styles.page}>
      <FloatingHearts />
      <div className={styles.card}>
        <p className={styles.eyebrow}>🎉 breaking news 🎉</p>
        <h1 className={styles.title}>I KNEW IT!!! 🥹💖</h1>
        <p className={styles.sub}>
          okay okay okay okay okay— 😭<br />
          I'm not crying YOU'RE crying 🫣
        </p>

        <div className={styles.imageWrapper}>
          <img src={yesImg} alt="Yes celebration" className={styles.image} />
        </div>
        <p className={styles.caption}>
          ← me rn after you said yes 💅✨
        </p>

        <p className={styles.musicNote}>
          🎵 hit Next for a lil something special~
        </p>

        <button
          className={styles.btnNext}
          onClick={handleNext}
          disabled={clicked}
        >
          {clicked ? '🎵 here we gooo...' : 'Next ➜'}
        </button>
      </div>
    </div>
  )
}

export default Yes
