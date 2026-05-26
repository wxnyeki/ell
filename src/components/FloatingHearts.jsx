import { useMemo } from 'react'
import styles from './FloatingHearts.module.css'

const HEART_COUNT = 18

function randomBetween(min, max) {
  return Math.random() * (max - min) + min
}

function FloatingHearts() {
  const hearts = useMemo(() => {
    return Array.from({ length: HEART_COUNT }, (_, i) => ({
      id: i,
      left: `${randomBetween(2, 96)}%`,
      size: `${randomBetween(14, 34)}px`,
      delay: `${randomBetween(0, 12)}s`,
      duration: `${randomBetween(8, 18)}s`,
      opacity: randomBetween(0.25, 0.65),
    }))
  }, [])

  return (
    <div className={styles.container} aria-hidden="true">
      {hearts.map((h) => (
        <span
          key={h.id}
          className={styles.heart}
          style={{
            left: h.left,
            fontSize: h.size,
            animationDelay: h.delay,
            animationDuration: h.duration,
            opacity: h.opacity,
          }}
        >
          ♥
        </span>
      ))}
    </div>
  )
}

export default FloatingHearts
