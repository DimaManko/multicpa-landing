import type { Tasks as TasksData } from '@/shared/api'
import snake from '@/shared/assets/img/multi-tasks-snake.png'
import snakeMobile from '@/shared/assets/img/tasks-snake-mobile.webp'
import { SectionLabel } from '@/shared/ui/SectionLabel'

import styles from './Tasks.module.scss'

type Props = {
  description: TasksData['description']
  tiles: TasksData['tiles']
}

export function Tasks({ description, tiles }: Props) {
  const formattedDescription = description.replace(/[ \t]+no outsourcing/i, '\nno outsourcing')

  return (
    <section className={styles.screen} aria-label="Multi-tasks">
      <div className={styles.container}>
        <div className={styles.label}>
          <SectionLabel>Multi-tasks</SectionLabel>
        </div>

        <div className={styles.grid}>
          <div className={styles.intro}>
            <p className={styles.description}>
              {formattedDescription.split(/(in-house team)/i).map((part) =>
                part.toLowerCase() === 'in-house team' ? (
                  <span className={styles.highlight} key={part}>
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
            </p>
            <picture className={styles.illustration}>
              <source media="(max-width: 768px)" srcSet={snakeMobile} />
              <img className={styles.image} src={snake} alt="" draggable={false} />
            </picture>
          </div>

          <div className={styles.cards}>
            {[
              { id: 'first-column', items: tiles.slice(0, 2) },
              { id: 'second-column', items: tiles.slice(2) },
            ].map(({ id, items }) => (
              <div className={styles.column} key={id}>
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
