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
          scrub: 0.5,
        },
      })
    }

    const hero = root.querySelector('.editorial-hero')
    const heroLines = gsap.utils.toArray('[data-hero-line]', root)
    const heroStage = root.querySelector('[data-hero-stage]')
    if (hero && heroLines.length) {
      gsap.fromTo(heroLines, {
        yPercent: 112,
        autoAlpha: 0,
      }, {
        yPercent: 0,
        autoAlpha: 1,
        duration: 0.9,
        stagger: 0.13,
        delay: 0.16,
        ease: 'power4.out',
      })
    }
    if (hero && heroStage) {
      gsap.to(heroStage, {
        yPercent: 12,
        scale: 0.96,
        transformOrigin: 'center top',
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      })
      gsap.to(gsap.utils.toArray('[data-hero-float]', root), {
        y: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
    }

    const revealImages = gsap.utils.toArray('[data-reveal-image]', root)
    revealImages.forEach((image) => {
      gsap.fromTo(image, {
        clipPath: 'inset(0 100% 0 0)',
        scale: 1.035,
      }, {
        clipPath: 'inset(0 0 0 0)',
        scale: 1,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: image,
          start: 'top 82%',
          once: true,
        },
      })
    })

    const bars = gsap.utils.toArray('[data-chart-bar]', root)
    if (bars.length) {
      gsap.fromTo(bars, { scaleY: 0 }, {
        scaleY: 1,
        transformOrigin: 'bottom center',
        duration: 0.9,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: bars[0].closest('.analytics-chart'),
          start: 'top 78%',
          once: true,
        },
      })
    }

    const counters = gsap.utils.toArray('[data-count]', root)
    counters.forEach((element) => {
      const target = Number(element.dataset.count)
      if (!Number.isFinite(target)) return
      const value = { current: 0 }
      const pad = Number(element.dataset.countPad) || 0
      gsap.to(value, {
        current: target,
        duration: 1.35,
        ease: 'power2.out',
        onUpdate: () => {
          element.textContent = String(Math.round(value.current)).padStart(pad, '0')
        },
        scrollTrigger: {
          trigger: element,
          start: 'top 86%',
          once: true,
        },
      })
    })

    const ring = root.querySelector('[data-progress-ring]')
    if (ring) {
      const radius = Number(ring.getAttribute('r'))
      const circumference = 2 * Math.PI * radius
      const completion = Number(ring.dataset.progressRing) / 100
      gsap.fromTo(ring, {
        strokeDasharray: circumference,
        strokeDashoffset: circumference,
      }, {
        strokeDasharray: circumference,
        strokeDashoffset: circumference * (1 - completion),
        duration: 1.25,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ring,
          start: 'top 82%',
          once: true,
        },
      })
    }

    const experienceVisuals = gsap.utils.toArray('[data-experience-visual]', root)
    const experienceChapters = gsap.utils.toArray('[data-experience-chapter]', root)
    if (experienceVisuals.length && experienceVisuals.length === experienceChapters.length) {
      let activeIndex = 0
      gsap.set(experienceVisuals, {
        autoAlpha: 0,
        clipPath: 'inset(0 0 0 100%)',
        scale: 0.985,
      })
      gsap.set(experienceVisuals[0], {
        autoAlpha: 1,
        clipPath: 'inset(0 0 0 0)',
        scale: 1,
      })

      const activateVisual = (nextIndex) => {
        if (nextIndex === activeIndex) return
        gsap.to(experienceVisuals[activeIndex], {
          autoAlpha: 0,
          clipPath: 'inset(0 100% 0 0)',
          duration: 0.32,
          ease: 'power2.out',
          overwrite: 'auto',
        })
        gsap.fromTo(experienceVisuals[nextIndex], {
          autoAlpha: 0,
          clipPath: 'inset(0 0 0 100%)',
          scale: 0.985,
        }, {
          autoAlpha: 1,
          clipPath: 'inset(0 0 0 0)',
          scale: 1,
          duration: 0.58,
          ease: 'power3.out',
          overwrite: 'auto',
        })
        experienceChapters[activeIndex].classList.remove('is-active')
        experienceChapters[nextIndex].classList.add('is-active')
        activeIndex = nextIndex
      }

      experienceChapters.forEach((chapter, index) => {
        ScrollTrigger.create({
          trigger: chapter,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => activateVisual(index),
          onEnterBack: () => activateVisual(index),
        })
      })
    }

    const navLinks = gsap.utils.toArray('[data-nav-link]', root)
    navLinks.forEach((link) => {
      const target = root.querySelector(link.getAttribute('href'))
      if (!target) return
      ScrollTrigger.create({
        trigger: target,
        start: 'top 42%',
        end: 'bottom 42%',
        onToggle: ({ isActive }) => {
          if (!isActive) return
          navLinks.forEach((item) => {
            const isCurrent = item === link
            item.classList.toggle('is-current', isCurrent)
            if (isCurrent) item.setAttribute('aria-current', 'location')
            else item.removeAttribute('aria-current')
          })
        },
      })
    })

    const closingContent = root.querySelectorAll('.closing-copy > *')
    if (closingContent.length) {
      gsap.fromTo(closingContent, {
        y: 22,
        autoAlpha: 0,
      }, {
        y: 0,
        autoAlpha: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root.querySelector('.closing-section'),
          start: 'top 74%',
          once: true,
        },
      })
    }
  })

  responsiveMotion.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    const pin = root.querySelector('[data-journey-pin]')
    const track = root.querySelector('[data-journey-track]')
    const steps = gsap.utils.toArray('[data-journey-step]', root)
    const progress = root.querySelector('[data-journey-progress]')
    if (!pin || !track || steps.length < 2) return undefined

    const getDistance = () => Math.max(0, track.scrollWidth - pin.clientWidth)
    const setActiveStep = (progressValue) => {
      const nextIndex = Math.min(steps.length - 1, Math.floor(progressValue * steps.length))
      steps.forEach((step, index) => {
        step.classList.toggle('is-active', index === nextIndex)
        if (index === nextIndex) step.setAttribute('aria-current', 'step')
        else step.removeAttribute('aria-current')
      })
    }

    gsap.to(track, {
      x: () => -getDistance(),
      ease: 'none',
      scrollTrigger: {
        trigger: pin,
        start: 'top top+=78',
        end: () => `+=${getDistance()}`,
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (progress) gsap.set(progress, { scaleX: self.progress })
          setActiveStep(self.progress)
        },
        onRefresh: (self) => setActiveStep(self.progress),
      },
    })
  })

  ScrollTrigger.refresh()

  return {
    refresh: () => ScrollTrigger.refresh(),
    cleanup: () => responsiveMotion.revert(),
  }
}
