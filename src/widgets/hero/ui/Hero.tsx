import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import snake from '@/shared/assets/img/hero-snake.png'

import styles from './Hero.module.scss'

type HeroProps = {
  header?: ReactNode
  action?: ReactNode
  socials?: ReactNode
}

export function Hero({ header, action, socials }: HeroProps) {
  const { t } = useTranslation()
  const words = t('hero.words', { returnObjects: true })

  return (
    <section className={styles.screen} aria-labelledby="hero-title">
      {header && <div className={styles.header}>{header}</div>}

      <div className={styles.content}>
        <div className={styles.copy}>
          <h1
            id="hero-title"
            className={styles.title}
            aria-label={`${t('hero.title')} ${t('hero.verb')} ${words.join(', ')}`}
          >
            <span aria-hidden="true">
              {t('hero.title')}

              <span className={styles.titleLine}>
                <span>{t('hero.verb')}</span>

                <span className={styles.wordWindow}>
                  {words.map((word) => (
                    <span key={word} className={styles.word}>
                      {word}
                    </span>
                  ))}
                </span>
              </span>
            </span>
          </h1>

          <p className={styles.description}>{t('hero.description')}</p>

          {action}
        </div>

        <img className={styles.image} src={snake} alt="" draggable={false} />
      </div>

      {socials && <div className={styles.socials}>{socials}</div>}
    </section>
  )
}
