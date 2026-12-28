import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function attachScrollAnimations(root) {
  const context = gsap.context(() => {
    const revealItems = gsap.utils.toArray('[data-reveal]:not([hidden])', root)
    const pendingRevealItems = revealItems.filter((element) => element.getBoundingClientRect().top > window.innerHeight)
    if (pendingRevealItems.length) {
      gsap.set(pendingRevealItems, { autoAlpha: 0, y: 34, filter: 'blur(6px)' })
      ScrollTrigger.batch(pendingRevealItems, {
        start: 'top 82%',
        once: true,
        interval: 0.12,
        batchMax: 3,
        onEnter: (elements) => gsap.to(elements, {
          autoAlpha: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.88,
          stagger: 0.13,
          ease: 'power3.out',
          overwrite: 'auto',
        }),
        onEnterBack: (elements) => gsap.to(elements, {
          autoAlpha: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
          overwrite: 'auto',
        }),
      })
    }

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
      gsap.fromTo(parallaxImage, { scale: 1.04, yPercent: 3 }, {
        scale: 1.11,
        yPercent: -9,
        ease: 'none',
        scrollTrigger: {
          trigger: parallaxImage.closest('.lesson-story'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.65,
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
      y: -44,
      rotateX: 1.25,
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
