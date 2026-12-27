import type { Tasks as TasksData } from '@/shared/api'
import snake from '@/shared/assets/img/multi-tasks-snake.png'
import snakeMobile from '@/shared/assets/img/tasks-snake-mobile.webp'
import { SectionLabel } from '@/shared/ui/SectionLabel'

import { formatTasksDescription } from '../model/copy'

import styles from './Tasks.module.scss'

type Props = {
  description: TasksData['description']
  tiles: TasksData['tiles']
  locale: string
}

export function Tasks({ description, tiles, locale }: Props) {
  const { before, highlight, after } = formatTasksDescription(description, locale)

  return (
    <section className={styles.screen} aria-label="Multi-tasks">
      <div className={styles.container}>
        <div className={styles.label}>
          <SectionLabel>Multi-tasks</SectionLabel>
        </div>

        <div className={styles.grid}>
          <div className={styles.intro} data-anim="intro">
            <p className={styles.description}>
              {before}
              {highlight && <span className={styles.highlight}>{highlight}</span>}
              {after}
            </p>

            <picture className={styles.illustration}>
              <source media="(max-width: 768px)" srcSet={snakeMobile} />
              <img className={styles.image} src={snake} alt="" draggable={false} />
            </picture>
          </div>

          <div className={styles.cards} data-snap-scrollable>
            {[
              { id: 'first-column', items: tiles.slice(0, 2) },
              { id: 'second-column', items: tiles.slice(2) },
            ].map(({ id, items }) => (
              <div className={styles.column} data-anim="column" key={id}>
                {items.map(({ title, text }) => (
                  <article className={styles.card} key={title}>
                    <h2 className={styles.title}>{title}</h2>
                    <p className={styles.text}>{text}</p>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
