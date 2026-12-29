import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function attachScrollAnimations(root) {
  const responsiveMotion = gsap.matchMedia()
  responsiveMotion.add('(min-width: 821px) and (prefers-reduced-motion: no-preference)', () => {
    const steps = gsap.utils.toArray('[data-journey-step]', root)
    const scenes = gsap.utils.toArray('[data-journey-scene]', root)

    if (!steps.length || steps.length !== scenes.length) return undefined

    let activeIndex = steps.reduce((currentIndex, step, index) => (
      step.getBoundingClientRect().top < window.innerHeight * 0.58 ? index : currentIndex
    ), 0)

    const activateStep = (nextIndex) => {
      if (nextIndex === activeIndex) return

      gsap.to(scenes[activeIndex], {
        autoAlpha: 0,
        y: -12,
        duration: 0.24,
        ease: 'power2.out',
        overwrite: 'auto',
      })
      gsap.fromTo(scenes[nextIndex], { autoAlpha: 0, y: 14 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.42,
        ease: 'power3.out',
        overwrite: 'auto',
      })
      steps[activeIndex].classList.remove('is-active')
      steps[activeIndex].removeAttribute('aria-current')
      steps[nextIndex].classList.add('is-active')
      steps[nextIndex].setAttribute('aria-current', 'step')
      activeIndex = nextIndex
    }

    gsap.set(scenes, { autoAlpha: 0, y: 14 })
    gsap.set(scenes[activeIndex], { autoAlpha: 1, y: 0 })
    steps.forEach((step, index) => {
      step.classList.toggle('is-active', index === activeIndex)
      if (index === activeIndex) step.setAttribute('aria-current', 'step')
      else step.removeAttribute('aria-current')

      ScrollTrigger.create({
        trigger: step,
        start: 'top 58%',
        end: 'bottom 42%',
        onEnter: () => activateStep(index),
        onEnterBack: () => activateStep(index),
      })
    })
    return undefined
  })

  ScrollTrigger.refresh()

  return {
    refresh: () => ScrollTrigger.refresh(),
    cleanup: () => {
      responsiveMotion.revert()
    },
  }
}
