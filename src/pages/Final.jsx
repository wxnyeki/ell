import { useNavigate } from 'react-router-dom'
import styles from './Final.module.css'

import finalImg from '../assets/final.png'

function Final() {
  const navigate = useNavigate()

  return (
    <div className={styles.page}>
      <div className={styles.confetti} aria-hidden="true">
        {['💕','🌸','💖','🌺','💗','✨','💝','🌷','🥳','🎊','💘','🫶'].map((e, i) => (
          <span
            key={i}
            className={styles.confettiPiece}
            style={{ animationDelay: `${i * 0.35}s`, left: `${6 + i * 8}%` }}
          >
            {e}
          </span>
        ))}
      </div>

      <div className={styles.card}>
        <p className={styles.eyebrow}>🎊 we are so back 🎊</p>

        <div className={styles.heartBig}>💝</div>

        <h1 className={styles.title}>
          it's officially us now 🥹<br />
          <span className={styles.titleSmall}>no take-backsies, it's in the app 📱</span>
        </h1>

        <div className={styles.imageWrapper}>
          <img src={finalImg} alt="Together forever" className={styles.image} />
        </div>

        <p className={styles.caption}>← evidence. this is legally binding. 📜⚖️</p>

        <div className={styles.vibes}>
          <p>🎵 our song is playing rn btw 👆</p>
          <p>🧠 i thought about this for 3 weeks</p>
          <p>🫀 you literally own this thing now</p>
        </div>

        <p className={styles.message}>
          okay but fr fr — you mean everything to me 🌍<br />
          and i'm so glad you didn't pick No 😭💕<br />
          (the button was gonna fight you if you did 🥊)
        </p>

        <button className={styles.btnHome} onClick={() => navigate('/')}>
          replay from the start 🔁
        </button>

        <p className={styles.footnote}>
          made with way too much love and zero chill 💘
        </p>
      </div>
    </div>
  )
}

export default Final
