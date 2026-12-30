import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function attachScrollAnimations(root) {
  const responsiveMotion = gsap.matchMedia()

  responsiveMotion.add('(prefers-reduced-motion: no-preference)', () => {
    const progressBar = root.querySelector('[data-scroll-progress]')
    if (progressBar) {
      gsap.to(progressBar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.45,
        },
      })
    }

    const hero = root.querySelector('.hero')
    const heroCopy = root.querySelector('.hero-copy')
    const heroDashboard = root.querySelector('.hero-dashboard')
    if (hero && heroCopy && heroDashboard) {
      gsap.to(heroCopy, {
        y: -38,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      })
      gsap.to(heroDashboard, {
        y: 58,
        scale: 1.025,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.9,
        },
      })
    }

    const courseCards = gsap.utils.toArray('.course-card', root)
    if (courseCards.length) {
      gsap.fromTo(courseCards, {
        y: 34,
        autoAlpha: 0,
      }, {
        y: 0,
        autoAlpha: 1,
        stagger: 0.09,
        duration: 0.55,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.course-grid',
          start: 'top 86%',
          once: true,
        },
      })
    }

    const closing = root.querySelector('.closing-section')
    const closingArt = root.querySelector('.closing-art')
    if (closing && closingArt) {
      gsap.fromTo(closingArt, {
        y: 28,
        rotation: -8,
      }, {
        y: -12,
        rotation: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: closing,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.7,
        },
      })
    }

    const experienceSection = root.querySelector('.experience-section')
    const dashboard = root.querySelector('.experience-dashboard .hero-dashboard')
    if (experienceSection && dashboard) {
      gsap.fromTo(dashboard, {
        y: 42,
        rotationX: 5,
        rotationY: -3,
        scale: 0.98,
        transformPerspective: 1200,
      }, {
        y: 0,
        rotationX: 0,
        rotationY: 0,
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: experienceSection,
          start: 'top bottom',
          end: 'center 55%',
          scrub: 0.8,
        },
      })
    }

    const weekCard = root.querySelector('.portal-week-card')
    const chartBars = gsap.utils.toArray('.week-chart i', root)
    if (weekCard && chartBars.length) {
      gsap.fromTo(chartBars, { scaleY: 0 }, {
        scaleY: 1,
        ease: 'none',
        stagger: 0.045,
        scrollTrigger: {
          trigger: weekCard,
          start: 'top 92%',
          end: 'top 48%',
          scrub: 0.65,
        },
      })
    }

    const journeyTrack = root.querySelector('[data-journey-track]')
    if (journeyTrack) {
      const updateProgress = (self) => {
        journeyTrack.style.setProperty('--journey-progress', self.progress.toFixed(3))
      }
      const trigger = ScrollTrigger.create({
        trigger: journeyTrack,
        start: 'top 80%',
        end: 'bottom 20%',
        onUpdate: updateProgress,
        onRefresh: updateProgress,
      })
      updateProgress(trigger)
    }
  })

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
        scale: 0.99,
        duration: 0.28,
        ease: 'power2.out',
        overwrite: 'auto',
      })
      gsap.fromTo(scenes[nextIndex], {
        autoAlpha: 0,
        y: 14,
        scale: 1.015,
        clipPath: 'inset(0 100% 0 0 round 10px)',
      }, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        clipPath: 'inset(0 0 0 0 round 10px)',
        duration: 0.52,
        ease: 'power3.out',
        overwrite: 'auto',
      })
      steps[activeIndex].classList.remove('is-active')
      steps[activeIndex].removeAttribute('aria-current')
      steps[nextIndex].classList.add('is-active')
      steps[nextIndex].setAttribute('aria-current', 'step')
      activeIndex = nextIndex
    }

    gsap.set(scenes, {
      autoAlpha: 0,
      y: 14,
      scale: 1,
      clipPath: 'inset(0 100% 0 0 round 10px)',
    })
    gsap.set(scenes[activeIndex], {
      autoAlpha: 1,
      y: 0,
      clipPath: 'inset(0 0 0 0 round 10px)',
    })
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
