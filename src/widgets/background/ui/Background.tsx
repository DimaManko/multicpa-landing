import { type ReactNode, useRef } from 'react'

import { useGlowSweep } from '../model/useGlowSweep'

import styles from './background.module.scss'

interface BackgroundProps {
  children?: ReactNode
  isDimmed?: boolean
  variant?: 'page' | 'menu'
}

export function Background({ children, isDimmed = false, variant = 'page' }: BackgroundProps) {
  const glowRef = useRef<HTMLDivElement>(null)

  useGlowSweep(glowRef)

  const className = variant === 'menu' ? `${styles.screen} ${styles.menu}` : styles.screen

  return (
    <div className={className} data-dimmed={isDimmed}>
      <div className={styles.grid} aria-hidden="true">
        {variant === 'page' && <div ref={glowRef} className={styles.glow} />}
      </div>
      {children}
    </div>
  )
}
