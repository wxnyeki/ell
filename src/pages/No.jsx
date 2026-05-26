import { useNavigate } from 'react-router-dom'
import styles from './No.module.css'

import noImg from '../assets/no.png'

function No() {
  const navigate = useNavigate()

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <p className={styles.eyebrow}>😐 really. REALLY.</p>
        <h1 className={styles.title}>So you chose violence 😤</h1>

        <div className={styles.imageWrapper}>
          <img src={noImg} alt="Crossed arms" className={styles.image} />
        </div>

        <p className={styles.caption}>← this is your fault. look what you did. 💔</p>

        <div className={styles.roasts}>
          <p>🚩 this is going in my diary</p>
          <p>🧸 my teddy bear would NEVER</p>
          <p>📉 your rizz just dropped to zero</p>
        </div>

        <p className={styles.sub}>
          jk jk jk... but also not really 😭<br />
          you still have a chance to fix this bestie 👇
        </p>

        <button className={styles.btnTryAgain} onClick={() => navigate('/')}>
          okay fine let me reconsider 🥺
        </button>

        <p className={styles.footnote}>
          (the correct answer was Yes, just so you know 💅)
        </p>
      </div>
    </div>
  )
}

export default No
