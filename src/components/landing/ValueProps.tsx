import { Reveal } from '@/components/motion/Reveal'

import styles from './ValueProps.module.scss'

const VALUES = [
  {
    title: 'Two implementations, one resource',
    body: 'React for app work, plain HTML/CSS/JS for Webflow. The same component, ported properly — not a React build with a note apologising for it.',
  },
  {
    title: 'Code you own',
    body: 'Nothing installs. You copy the file into your project and it is yours to change. No package to track, no breaking major version waiting for you.',
  },
  {
    title: 'Built to keep growing',
    body: 'Buttons today. Text animations, page transitions and scroll work next. One membership covers whatever gets added.',
  },
] as const

export function ValueProps() {
  return (
    <section className={styles.section} aria-labelledby="why">
      <div className={styles.inner}>
        <h2 id="why" className={styles.heading}>
          Why it is built this way
        </h2>

        <Reveal as="ul" className={styles.grid} stagger={0.1}>
          {VALUES.map((value) => (
            <li key={value.title} className={styles.item}>
              <h3 className={styles.title}>{value.title}</h3>
              <p className={styles.body}>{value.body}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
