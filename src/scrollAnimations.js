import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function attachScrollAnimations(root) {
  const context = gsap.context(() => {
    const revealItems = gsap.utils.toArray('[data-reveal]', root)
    ScrollTrigger.batch(revealItems, {
      start: 'top 88%',
      once: true,
      interval: 0.1,
      batchMax: 4,
      onEnter: (elements) => gsap.fromTo(
        elements,
        { autoAlpha: 0, y: 22 },
        { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out', overwrite: 'auto' },
      ),
    })

    const path = root.querySelector('.learning-path')
    const progressFill = root.querySelector('.learning-path__progress')
    if (path && progressFill) {
      gsap.fromTo(progressFill, { scaleY: 0 }, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: path,
          start: 'top 70%',
          end: 'bottom 60%',
          scrub: 0.65,
        },
      })
    }

    const parallaxImage = root.querySelector('[data-parallax-image]')
    if (parallaxImage) {
      gsap.to(parallaxImage, {
        yPercent: -7,
        ease: 'none',
        scrollTrigger: {
          trigger: parallaxImage.closest('.lesson-story'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        },
      })
    }

    const scrollProgress = root.querySelector('.scroll-progress__bar')
    if (scrollProgress) {
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => gsap.set(scrollProgress, { scaleX: self.progress }),
      })
    }
  }, root)

  const responsiveMotion = gsap.matchMedia()
  responsiveMotion.add('(min-width: 900px)', () => {
    const dashboard = root.querySelector('.hero-dashboard')
    const hero = root.querySelector('.hero')
    if (!dashboard || !hero) return undefined

    gsap.to(dashboard, {
      y: -30,
      rotateX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.7,
      },
    })
    return undefined
  })

  ScrollTrigger.refresh()

  return {
    refresh: () => ScrollTrigger.refresh(),
    cleanup: () => {
      context.revert()
      responsiveMotion.revert()
    },
  }
}
