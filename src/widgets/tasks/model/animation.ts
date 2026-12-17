import gsap from 'gsap'

export const tasksEnter = (element: HTMLElement) => {
  const intro = element.querySelector<HTMLElement>('[data-anim="intro"]')
  const [middle, right] = element.querySelectorAll<HTMLElement>('[data-anim="column"]')

  if (!intro || !middle || !right) {
    return
  }

  gsap.set(element, { x: 0, yPercent: 0, autoAlpha: 1 })
  gsap.set([intro, middle, right], { x: 0, y: 0, autoAlpha: 1 })

  const bounds = element.getBoundingClientRect()
  const introShift = bounds.left - intro.getBoundingClientRect().right
  const middleShift = bounds.right - middle.getBoundingClientRect().left
  const rightShift = bounds.right - right.getBoundingClientRect().left

  return gsap
    .timeline({ defaults: { duration: 0.5, ease: 'power2.out', immediateRender: true } })
    .from(intro, { x: introShift })
    .from(middle, { x: middleShift })
    .from(right, { x: rightShift })
}
