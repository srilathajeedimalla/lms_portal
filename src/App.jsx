import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { CareerScrollStory } from './components/CareerScrollStory'
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Bell,
  BookOpen,
  BrainCircuit,
  CalendarDays,
  Check,
  ChevronDown,
  CirclePlay,
  ClipboardCheck,
  Clock3,
  Cloud,
  Code2,
  FileText,
  LayoutDashboard,
  Menu,
  Play,
  Search,
  Sparkles,
  X,
} from 'lucide-react'



const currentYear = new Date().getFullYear()
const lessonVideo = 'https://videos.pexels.com/video-files/3209298/3209298-hd_1920_1080_25fps.mp4'
const isHeroPreview = new URLSearchParams(window.location.search).get('hero-preview') === '1'

const navigation = [
  ['Overview', '#top'],
  ['Courses', '#courses'],
  ['Learning experience', '#experience'],
  ['How it works', '#how-it-works'],
  ['About us', '#about'],
]

function RandomLetterLink({ label, href, onClick }) {
  const letters = label.split('')
  return (
    <a
      className="random-letter-link"
      href={href}
      onClick={onClick}
      aria-label={label}
    >
      <span aria-hidden="true">
        {letters.map((letter, index) => (
          <span
            className="random-letter-link__letter"
            key={`${letter}-${index}`}
            style={{ '--letter-delay': `${index * 24}ms` }}
          >
            {letter === ' ' ? '\u00A0' : letter}
          </span>
        ))}
      </span>
    </a>
  )
}

const overviewPillars = [
  {
    number: '01',
    title: 'Learn at your own pace',
    copy: 'Return to lessons when it suits you and keep the important ideas close.',
    image: '/images/learning-laptop.webp',
  },
  {
    number: '02',
    title: 'Practice what you learn',
    copy: 'Turn explanations into work through guided assignments and projects.',
    image: '/images/lesson-preview.webp',
  },
  {
    number: '03',
    title: 'Understand your progress',
    copy: 'See completed lessons, upcoming work, and practice feedback in one place.',
    image: '/images/learning-path.webp',
  },
]

const sampleTestimonials = [
  {
    quote: 'The course structure made it easier to focus on one useful skill at a time.',
    name: 'Sample learner',
    course: 'Full-stack development',
  },
  {
    quote: 'Seeing my practice progress alongside the next lesson kept the experience clear.',
    name: 'Sample learner',
    course: 'Data analytics foundations',
  },
]

const dashboardTabs = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'My courses', icon: BookOpen },
  { label: 'Assessments', icon: ClipboardCheck },
]

const dashboardViews = {
  Overview: {
    welcome: 'Good morning, Alex',
    subtitle: 'Pick up right where you left off.',
    course: 'Full-stack development',
    progress: '68%',
    lesson: 'Building your first API',
    note: 'Up next · Lesson 08',
  },
  'My courses': {
    welcome: 'Your learning space',
    subtitle: 'Explore your available courses.',
    course: 'Python for practical problem-solving',
    progress: '42%',
    lesson: 'Working with functions',
    note: 'Up next · Lesson 05',
  },
  Assessments: {
    welcome: 'Check your understanding',
    subtitle: 'Practice tests and feedback in one clear view.',
    course: 'JavaScript fundamentals quiz',
    progress: 'Ready',
    lesson: '12 questions · 20 minutes',
    note: 'Available now · Practice test',
  },
}

const courseCategories = ['All courses', 'Development', 'Data & AI', 'Cloud']

const courses = [
  {
    title: 'Full-stack development',
    category: 'Development',
    description: 'Build modern web experiences from interface to API.',
    detail: '8 modules · 24 lessons',
    image: '/images/learning-laptop.webp',
    imageAlt: 'Learner working on a laptop in a bright study space',
    icon: Code2,
    tone: 'forest',
  },
  {
    title: 'Python for practical problem-solving',
    category: 'Development',
    description: 'Start with the essentials, then turn ideas into useful tools.',
    detail: '6 modules · 18 lessons',
    image: '/images/classroom.webp',
    imageAlt: 'A modern classroom prepared for a learning session',
    icon: BrainCircuit,
    tone: 'sage',
  },
  {
    title: 'Data analytics foundations',
    category: 'Data & AI',
    description: 'Read data, uncover patterns, and tell a clearer story.',
    detail: '5 modules · 16 lessons',
    image: '/images/data-analytics.webp',
    imageAlt: 'A laptop displaying charts and data visualizations',
    icon: FileText,
    tone: 'clay',
  },
  {
    title: 'Cloud computing essentials',
    category: 'Cloud',
    description: 'Understand the building blocks behind dependable services.',
    detail: '4 modules · 12 lessons',
    image: '/images/cloud-network.webp',
    imageAlt: 'A digital globe representing connected cloud services',
    icon: Cloud,
    tone: 'gold',
  },
]

const learningSteps = [
  {
    number: '01',
    title: 'Find your course',
    copy: 'Browse a clear course library and choose what you want to learn next.',
    icon: Search,
    preview: {
      label: 'Course library',
      title: 'Full-stack development',
      detail: '8 modules · 24 lessons',
      image: '/images/learning-laptop.webp',
    },
  },
  {
    number: '02',
    title: 'Learn at your pace',
    copy: 'Watch recorded lessons, save your place, and revisit key ideas.',
    icon: CirclePlay,
    preview: {
      label: 'Recorded lesson',
      title: 'Building your first API',
      detail: 'Lesson 08 · 12:48',
      image: '/images/lesson-preview.webp',
    },
  },
  {
    number: '03',
    title: 'See your progress',
    copy: 'Take a practice test and understand what to work on next.',
    icon: Award,
    preview: {
      label: 'Your learning',
      title: 'A clear view of your progress',
      detail: 'Full-stack development · 68% complete',
      image: '/images/learning-path.webp',
      progress: 68,
    },
  },
]

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Veltisys Learning Portal, home">
      <span className="brand__mark" aria-hidden="true"><BookOpen size={19} strokeWidth={2} /></span>
      <span className="brand__name">
        <strong>Veltisys</strong>
        <small>Learning Portal</small>
      </span>
    </a>
  )
}

function CursorAura() {
  const cursorRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!cursor || preference.matches || !window.matchMedia('(pointer:fine)').matches) return undefined

    let frame
    let targetX = -100
    let targetY = -100
    let currentX = -100
    let currentY = -100
    let visible = false
    let lastMove = 0

    const move = (event) => {
      targetX = event.clientX
      targetY = event.clientY
      visible = true
      cursor.classList.add('is-visible')
      lastMove = performance.now()
      start()
    }

    const leave = () => {
      visible = false
      cursor.classList.remove('is-visible')
    }

    const animate = () => {
      currentX += (targetX - currentX) * 0.16
      currentY += (targetY - currentY) * 0.16
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`
      const settling = Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2
      if (visible && performance.now() - lastMove < 1200) {
        frame = window.requestAnimationFrame(animate)
      } else if (settling) {
        frame = window.requestAnimationFrame(animate)
      }
    }

    const start = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(animate)
    }

    const overInteractive = (event) => {
      const target = document.elementFromPoint(event.clientX, event.clientY) || event.target
      const interactive = Boolean(target.closest('a, button, input, textarea, select, [role="button"]'))
      const visual = Boolean(target.closest('img, svg, canvas, video, .hero-journey, .career-photo-film, .course-card, .portal-window'))
      const content = Boolean(target.closest('h1, h2, h3, h4, p, article, img, svg, canvas, video, .course-card, .career-photo-film, .portal-window'))
      cursor.classList.toggle('is-interactive', interactive)
      cursor.classList.toggle('is-content', visual || content)
    }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointermove', overInteractive, { passive: true })
    document.addEventListener('pointerleave', leave)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointermove', start)
      window.removeEventListener('pointermove', overInteractive)
      document.removeEventListener('pointerleave', leave)
    }
  }, [])

  return createPortal(
    <div className="cursor-aura" ref={cursorRef} aria-hidden="true">
      <span />
      <i />
    </div>,
    document.body,
  )
}

function PortalPreloader({ leaving }) {
  return (
    <div className={`portal-preloader${leaving ? ' portal-preloader--leaving' : ''}`} role="status" aria-live="polite">
      <div className="portal-preloader__content">
        <div className="portal-preloader__emblem" aria-hidden="true">
          <span className="portal-preloader__orbit" />
          <span className="portal-preloader__mark"><BookOpen size={25} strokeWidth={1.8} /></span>
          <span className="portal-preloader__spark" />
        </div>
        <p className="portal-preloader__brand">Veltisys <span>Learning Portal</span></p>
        <p className="portal-preloader__message">Preparing your learning space</p>
        <div className="portal-preloader__track" aria-hidden="true"><span /></div>
      </div>
    </div>
  )
}

function PortalDashboard({ onPreview }) {
  const [activeTab, setActiveTab] = useState('Overview')
  const currentView = dashboardViews[activeTab]
  const isAssessment = activeTab === 'Assessments'

  return (
    <div className="portal-window">
      <div className="portal-topbar">
        <div className="portal-window-brand">
          <span className="portal-window-brand__mark"><BookOpen size={14} aria-hidden="true" /></span>
          <span>Veltisys <b>learn</b></span>
        </div>
        <div className="portal-topbar__tools">
          <div className="portal-search"><Search size={14} aria-hidden="true" /><span>Search learning</span><kbd>⌘ K</kbd></div>
          <span className="portal-icon-button" aria-hidden="true">
            <Bell size={16} aria-hidden="true" /><i />
          </span>
          <span className="avatar avatar--small" aria-label="Alex Chen profile">AC</span>
        </div>
      </div>

      <div className="portal-layout">
        <aside className="portal-sidebar" aria-label="Portal sections">
          <p className="portal-sidebar__label">WORKSPACE</p>
          <div className="portal-sidebar__links">
            {dashboardTabs.map(({ label, icon: Icon }) => (
              <button
                className={`portal-side-link${activeTab === label ? ' is-active' : ''}`}
                type="button"
                key={label}
                aria-pressed={activeTab === label}
                onClick={() => setActiveTab(label)}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{label}</span>
                {label === 'Assessments' && <span className="portal-side-link__count">2</span>}
              </button>
            ))}
          </div>
          <div className="portal-sidebar__course">
            <span className="course-dot" />
            <div><b>Learning plan</b><small>Current term</small></div>
            <ChevronDown size={14} aria-hidden="true" />
          </div>
          <div className="portal-sidebar__profile">
            <span className="avatar">AC</span>
            <span><b>Alex Chen</b><small>Student account</small></span>
            <ChevronDown size={14} aria-hidden="true" />
          </div>
        </aside>

        <div className="portal-main">
          <div className="portal-greeting">
            <div>
              <p className="portal-overline">YOUR LEARNING · OVERVIEW</p>
              <p className="portal-greeting__title">{currentView.welcome}</p>
              <p>{currentView.subtitle}</p>
            </div>
            <span className="portal-date">
              <CalendarDays size={14} aria-hidden="true" /> This week <ChevronDown size={13} aria-hidden="true" />
            </span>
          </div>

          <div className="portal-content-grid">
            <div className="portal-focus-card">
              <div className="portal-focus-card__heading">
                <div>
                  <span className="portal-card-label">{isAssessment ? 'PRACTICE ASSESSMENT' : 'PICK UP WHERE YOU LEFT OFF'}</span>
                  <p className="portal-focus-title">{currentView.course}</p>
                </div>
                <span className={`portal-progress-tag${isAssessment ? ' portal-progress-tag--ready' : ''}`}>
                  {currentView.progress}{!isAssessment && ' complete'}
                </span>
              </div>
              <button
                className="portal-lesson-image"
                type="button"
                onClick={onPreview}
                aria-label="Play recorded lesson preview"
              >
                <img src="/images/lesson-preview.webp" alt="" />
                <span className="portal-lesson-image__play"><Play size={17} fill="currentColor" aria-hidden="true" /></span>
                <span className="portal-lesson-image__length"><Clock3 size={12} aria-hidden="true" /> 12:48</span>
                <span className="portal-lesson-image__type">RECORDED LESSON</span>
              </button>
              <div className="portal-lesson-footer">
                <div>
                  <b>{currentView.lesson}</b>
                  <span>{currentView.note}</span>
                </div>
                <button className="portal-continue" type="button" onClick={onPreview} aria-label="Continue the lesson preview">
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
              <div className={`portal-progress-track${isAssessment ? ' portal-progress-track--complete' : ''}`} aria-hidden="true">
                <span />
              </div>
            </div>

            <div className="portal-side-stack">
              <div className="portal-week-card">
                <div className="portal-mini-heading">
                  <span>YOUR WEEK</span>
                  <span aria-hidden="true"><ArrowUpRight size={14} /></span>
                </div>
                <div className="week-number">04<span>h</span> <small>20m</small></div>
                <p>Learning time <span>+12% this week</span></p>
                <div className="week-chart" aria-label="Weekly learning activity chart">
                  {[34, 52, 40, 78, 60, 92, 48].map((height, index) => (
                  <span className={index === 5 ? 'is-today' : ''} style={{ '--bar-height': `${height}%`, '--bar-delay': `${index * 70}ms` }} key={index}>
                      <i />
                    </span>
                  ))}
                </div>
                <div className="week-days"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div>
              </div>
              <div className="portal-assessment-card">
                <span className="assessment-icon"><ClipboardCheck size={17} aria-hidden="true" /></span>
                <div><b>Quick check-in</b><span>JavaScript · 12 questions</span></div>
                <ArrowUpRight size={15} aria-hidden="true" />
              </div>
            </div>
          </div>
          <div className="portal-bottom-note"><Sparkles size={13} aria-hidden="true" /> A calm place to make progress, one lesson at a time.</div>
        </div>
      </div>
    </div>
  )
}

function CourseCard({ course, onPreview, hidden }) {
  const Icon = course.icon

  return (
    <article className={`course-card course-card--${course.tone}`} hidden={hidden}>
      <button className="course-card__image" type="button" onClick={onPreview} aria-label={`Preview ${course.title}`}>
        <img src={course.image} alt={course.imageAlt} loading="lazy" />
        <span className="course-card__image-icon"><Icon size={18} aria-hidden="true" /></span>
        <span className="course-card__play"><Play size={14} fill="currentColor" aria-hidden="true" /></span>
      </button>
      <div className="course-card__body">
        <div className="course-card__meta"><span>{course.category}</span><span>{course.detail}</span></div>
        <h3>{course.title}</h3>
        <p>{course.description}</p>
        <button className="course-card__link" type="button" onClick={onPreview}>
          Preview course <ArrowUpRight size={15} aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}

function JourneyPreview({ step }) {
  return (
    <div className="journey-preview">
      <div className="journey-preview__topbar">
        <span className="journey-preview__brand">
          <span className="journey-preview__mark"><BookOpen size={13} aria-hidden="true" /></span>
          Veltisys <b>learn</b>
        </span>
        <span className="journey-preview__account">Your learning</span>
      </div>
      <div className="journey-preview__image">
        <img src={step.preview.image} alt="" loading="lazy" />
        {step.number === '02' && (
          <span className="journey-preview__play"><Play size={17} fill="currentColor" aria-hidden="true" /></span>
        )}
      </div>
      <div className="journey-preview__content">
        <span className="journey-preview__label">{step.preview.label}</span>
        <strong>{step.preview.title}</strong>
        <span className="journey-preview__detail">{step.preview.detail}</span>
        {step.preview.progress && (
          <div className="journey-preview__progress" aria-hidden="true">
            <span style={{ width: `${step.preview.progress}%` }} />
          </div>
        )}
      </div>
    </div>
  )
}

function EditorialOverview() {
  return (
    <section className="editorial-overview" id="about" aria-labelledby="overview-title">
      <div className="page-wrap">
        <div className="editorial-overview__heading">
          <span className="eyebrow">A new way to experience learning</span>
          <h2 id="overview-title">Less searching. More meaningful progress.</h2>
          <p>
            Veltisys brings courses, recorded lessons, practice, and progress into one clear
            learning rhythm.
          </p>
        </div>
        <div className="overview-pillars">
          {overviewPillars.map((pillar) => (
            <article className="overview-pillar" key={pillar.number}>
              <span className="overview-pillar__number">{pillar.number}</span>
              <div className="overview-pillar__image">
                <img src={pillar.image} alt="" loading="lazy" />
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function LearningAnalytics() {
  return (
    <section className="learning-analytics" aria-labelledby="analytics-title">
      <div className="page-wrap learning-analytics__grid">
        <div className="learning-analytics__copy">
          <span className="eyebrow">Illustrative learner analytics</span>
          <h2 id="analytics-title">See the learning journey in motion.</h2>
          <p>
            The chart and counters show how a sample learner dashboard could summarize activity.
            They are examples, not live platform statistics.
          </p>
          <div className="learning-analytics__metrics">
            <div><strong>24</strong><span>Example lessons</span></div>
            <div><strong>68%</strong><span>Course progress</span></div>
            <div><strong>4h 20m</strong><span>Weekly study</span></div>
          </div>
        </div>
        <div className="learning-analytics__board" aria-label="Illustrative learning activity chart">
          <div className="learning-analytics__board-top">
            <span>Weekly activity</span>
            <span>Sample data</span>
          </div>
          <div className="learning-analytics__bars">
            {[38, 62, 46, 82, 58, 92, 72].map((height, index) => (
              <span key={index}><i style={{ height: `${height}%` }} /></span>
            ))}
          </div>
          <div className="learning-analytics__days">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => <span key={`${day}-${index}`}>{day}</span>)}
          </div>
        </div>
      </div>
    </section>
  )
}

function StudentStories() {
  return (
    <section className="student-stories" aria-labelledby="student-stories-title">
      <div className="page-wrap">
        <div className="student-stories__heading">
          <span className="eyebrow">Sample learner stories</span>
          <h2 id="student-stories-title">Learning that makes the next step clearer.</h2>
        </div>
        <div className="student-stories__grid">
          {sampleTestimonials.map((story) => (
            <blockquote key={story.course}>
              <p>“{story.quote}”</p>
              <footer>
                <span>{story.name}</span>
                <small>{story.course}</small>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}

function App() {
  const pageRef = useRef(null)
  const dialogRef = useRef(null)
  const videoRef = useRef(null)
  const scrollRefreshRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All courses')
  const [videoOpen, setVideoOpen] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [preloaderVisible, setPreloaderVisible] = useState(true)
  const [preloaderLeaving, setPreloaderLeaving] = useState(false)

  useEffect(() => {
    if (!isHeroPreview) return undefined

    document.documentElement.classList.add('hero-preview-mode')
    window.scrollTo({ top: 0, behavior: 'instant' })
    const startedAt = performance.now()
    let frameId
    let segmentStartedAt = startedAt
    let segmentDuration = 26000
    let segmentStart = 0
    let segmentEnd = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)

    const animatePreview = (now) => {
      segmentEnd = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      const elapsed = now - segmentStartedAt
      const progress = Math.min(1, elapsed / segmentDuration)
      const eased = progress * progress * (3 - 2 * progress)
      window.scrollTo({ top: segmentStart + (segmentEnd - segmentStart) * eased, behavior: 'instant' })

      if (progress >= 1) {
        segmentStart = 0
        segmentEnd = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
        segmentStartedAt = now + 900
        segmentDuration = 26000
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
      frameId = window.requestAnimationFrame(animatePreview)
    }

    const startDelay = window.setTimeout(() => {
      segmentStart = 0
      segmentEnd = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      segmentStartedAt = performance.now()
      window.scrollTo({ top: 0, behavior: 'instant' })
      frameId = window.requestAnimationFrame(animatePreview)
    }, 1400)

    return () => {
      document.documentElement.classList.remove('hero-preview-mode')
      window.clearTimeout(startDelay)
      window.cancelAnimationFrame(frameId)
    }
  }, [])

  const visibleCourses = activeCategory === 'All courses'
    ? courses
    : courses.filter((course) => course.category === activeCategory)

  useEffect(() => {
    const updateHeader = () => {
      const next = window.scrollY > 18
      setScrolled((current) => current === next ? current : next)
    }

    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  useEffect(() => {
    const startedAt = performance.now()
    const shouldReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const minimumDisplayTime = shouldReduceMotion ? 250 : 720
    const exitDuration = shouldReduceMotion ? 0 : 380
    let hideTimer
    let removeTimer
    let fallbackTimer
    let dismissalQueued = false

    const hidePreloader = () => {
      if (dismissalQueued) return
      dismissalQueued = true
      window.clearTimeout(fallbackTimer)
      const remainingTime = Math.max(0, minimumDisplayTime - (performance.now() - startedAt))
      hideTimer = window.setTimeout(() => {
        setPreloaderLeaving(true)
        removeTimer = window.setTimeout(() => setPreloaderVisible(false), exitDuration)
      }, remainingTime)
    }

    fallbackTimer = window.setTimeout(hidePreloader, 1800)
    if (document.readyState === 'complete') hidePreloader()
    else window.addEventListener('load', hidePreloader, { once: true })

    return () => {
      window.removeEventListener('load', hidePreloader)
      window.clearTimeout(hideTimer)
      window.clearTimeout(removeTimer)
      window.clearTimeout(fallbackTimer)
    }
  }, [])

  useEffect(() => {
    const enableKeyboardNavigation = (event) => {
      if (event.key === 'Tab') document.documentElement.classList.add('keyboard-navigation')
    }
    const restorePointerNavigation = () => document.documentElement.classList.remove('keyboard-navigation')
    window.addEventListener('keydown', enableKeyboardNavigation)
    window.addEventListener('pointerdown', restorePointerNavigation)
    return () => {
      window.removeEventListener('keydown', enableKeyboardNavigation)
      window.removeEventListener('pointerdown', restorePointerNavigation)
      document.documentElement.classList.remove('keyboard-navigation')
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setReducedMotion(preference.matches)
    updatePreference()
    preference.addEventListener('change', updatePreference)
    return () => preference.removeEventListener('change', updatePreference)
  }, [])

  useEffect(() => {
    const hero = pageRef.current?.querySelector('.hero')
    const heroCopy = hero?.querySelector('.hero-copy')
    const heroImage = hero?.querySelector('.hero-journey-art')
    if (!hero || !heroCopy || !heroImage || reducedMotion) return undefined

    heroCopy.classList.remove('is-content-revealed')
    heroImage.classList.remove('is-image-revealed')

    const reveal = () => {
      heroImage.classList.add('is-image-revealed')
      window.setTimeout(() => heroCopy.classList.add('is-content-revealed'), 1050)
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        reveal()
        observer.disconnect()
      }
    }, { threshold: 0.38 })

    observer.observe(hero)
    return () => observer.disconnect()
  }, [reducedMotion])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (videoOpen && !dialog.open) dialog.showModal()
    if (!videoOpen && dialog.open) dialog.close()
  }, [videoOpen])

  useEffect(() => {
    const root = pageRef.current
    if (!root || reducedMotion) return undefined

    let cancelled = false
    let cleanup
    import('./scrollAnimations.js')
      .then(({ attachScrollAnimations }) => {
        if (cancelled) return
        const animations = attachScrollAnimations(root)
        cleanup = animations.cleanup
        scrollRefreshRef.current = animations.refresh
      })
      .catch((error) => {
        if (!cancelled) console.error('Unable to load LMS scroll animations.', error)
      })

    return () => {
      cancelled = true
      cleanup?.()
      scrollRefreshRef.current = null
    }
  }, [reducedMotion])

  useEffect(() => {
    scrollRefreshRef.current?.()
  }, [activeCategory])

  const closeMenu = () => setMenuOpen(false)
  const openVideo = () => setVideoOpen(true)
  const closeVideo = () => {
    videoRef.current?.pause()
    setVideoOpen(false)
  }

  return (
    <div className="site-shell" ref={pageRef}>
      <CursorAura />
      {preloaderVisible && <PortalPreloader leaving={preloaderLeaving} />}
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true">
        <span data-scroll-progress />
      </div>

      <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
        <div className="page-wrap nav-wrap">
          <Brand />
          <nav className={`primary-nav${menuOpen ? ' primary-nav--open' : ''}`} id="main-navigation" aria-label="Main navigation">
            {navigation.map(([label, href]) => (
              <RandomLetterLink key={href} label={label} href={href} onClick={closeMenu} />
            ))}
          </nav>
          <div className="header-actions">
            <a className="button button--primary" href="#courses">Explore courses <ArrowRight size={15} aria-hidden="true" /></a>
          </div>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title" data-enter>
          <div className="page-wrap hero-inner">
            <div className="hero-copy" data-enter>
              <p className="hero-kicker" data-hero-copy-item><span className="live-dot" /> VELTISYS LEARNING PORTAL</p>
              <h1 id="hero-title" data-enter-title data-hero-copy-item>Learn Smarter. Grow Faster.</h1>
              <p className="hero-lead" data-hero-copy-item>
                Your learning journey starts here. Access courses, attend live classes, track your progress, and achieve your goals through one connected learning platform.
              </p>
              <div className="hero-actions" data-hero-copy-item>
                <a className="button button--primary" href="#courses">Explore Courses <ArrowRight size={17} aria-hidden="true" /></a>
                <a className="button button--secondary" href="#portal"><Play size={15} aria-hidden="true" /> Student Login</a>
              </div>
              <div className="hero-trust" data-hero-copy-item>
                <span><Check size={14} aria-hidden="true" /> Pick up where you left off</span>
                <span><Check size={14} aria-hidden="true" /> Learn at your own pace</span>
              </div>
              <a className="hero-scroll" href="#experience" data-hero-copy-item><span>SCROLL TO EXPLORE</span><span className="hero-scroll__line" /></a>
            </div>

            {!isHeroPreview && (
              <div className="hero-dashboard-wrap" data-enter>
                <div className="hero-glow" aria-hidden="true" />
                <div className="hero-dashboard hero-journey">
                  <span className="hero-shader" aria-hidden="true" />
                  <img
                    className="hero-journey-art"
                    src="/images/hero-student-journey.png"
                    alt="A student learning online with live classes, assignments, quizzes, course progress and a certificate"
                  />
                  <a className="hero-annotation hero-annotation--live" href="#experience" aria-label="Go to live class learning experience">Live class</a>
                  <a className="hero-annotation hero-annotation--progress" href="#experience" aria-label="Go to course progress">Course progress</a>
                  <a className="hero-annotation hero-annotation--quiz" href="#how-it-works" aria-label="Go to learning assessments">Quick quiz</a>
                  <a className="hero-annotation hero-annotation--certificate" href="#about" aria-label="Go to learning achievements">Certificate</a>
                </div>
              </div>
            )}
          </div>
        </section>

        <CareerScrollStory />

        <EditorialOverview />

        <section className="portal-benefits" aria-label="Portal features">
          <div className="page-wrap benefits-row">
            <span className="benefits-lead">ONE PORTAL FOR</span>
            <span><BookOpen size={17} aria-hidden="true" /> Courses</span>
            <span><CirclePlay size={17} aria-hidden="true" /> Recorded lessons</span>
            <span><ClipboardCheck size={17} aria-hidden="true" /> Assessments</span>
            <span><Award size={17} aria-hidden="true" /> Progress reports</span>
          </div>
        </section>

        <section className="experience-section" id="experience" aria-labelledby="experience-title">
          <div className="page-wrap experience-grid">
            <div className="experience-copy">
              <span className="eyebrow">Learning, without the loose ends</span>
              <h2 id="experience-title">Everything for your next lesson is already in reach.</h2>
              <p>
                Move from a recorded class to a quick assessment and back to your course without losing your place.
                Veltisys keeps the important parts of learning connected.
              </p>
              <a className="text-link" href="#how-it-works">See how it works <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
            <div className="experience-dashboard">
              <div className="hero-dashboard" id="portal">
                <PortalDashboard onPreview={openVideo} />
              </div>
            </div>
          </div>
        </section>

        <section className="courses-section" id="courses" aria-labelledby="courses-title">
          <div className="page-wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow">The course library</span>
                <h2 id="courses-title">Choose a skill. Start with one lesson.</h2>
              </div>
              <p>Explore a few example learning paths in the Veltisys portal preview.</p>
            </div>
            <div className="course-filters" role="group" aria-label="Filter courses">
              {courseCategories.map((category) => (
                <button
                  type="button"
                  className={activeCategory === category ? 'is-active' : ''}
                  aria-pressed={activeCategory === category}
                  key={category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="course-grid">
              {courses.map((course) => (
                <CourseCard
                  course={course}
                  onPreview={openVideo}
                  hidden={!visibleCourses.includes(course)}
                  key={course.title}
                />
              ))}
            </div>
          </div>
        </section>

        <LearningAnalytics />

        <section className="path-section" id="how-it-works" aria-labelledby="path-title">
          <div className="page-wrap journey-layout">
            <div className="journey-heading">
              <div>
                <span className="eyebrow">A simple learning rhythm</span>
                <h2 id="path-title">From course choice to clear progress.</h2>
              </div>
              <p>Follow one learning path. The preview updates as you move through each step.</p>
            </div>
            <div className="journey-grid">
              <div className="journey-stage" aria-hidden="true">
                {learningSteps.map((step) => (
                  <div className="journey-stage__scene" data-journey-scene key={step.number}>
                    <JourneyPreview step={step} />
                  </div>
                ))}
              </div>
              <div className="journey-chapters" data-journey-track>
                <span className="journey-chapters__track" aria-hidden="true"><span /></span>
                {learningSteps.map(({ number, title, copy, icon: Icon, ...step }) => (
                  <article className="journey-chapter" data-journey-step key={number}>
                    <span className="journey-chapter__number">{number}</span>
                    <span className="journey-chapter__icon"><Icon size={19} aria-hidden="true" /></span>
                    <div className="journey-chapter__copy">
                      <h3>{title}</h3>
                      <p>{copy}</p>
                    </div>
                    <div className="journey-chapter__mobile-preview" aria-hidden="true">
                      <JourneyPreview step={{ number, ...step }} />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <StudentStories />

        <section className="closing-section" id="contact" aria-labelledby="closing-title">
          <div className="page-wrap closing-inner">
            <div className="closing-art" aria-hidden="true">
              <div className="closing-art__ring closing-art__ring--one" />
              <div className="closing-art__ring closing-art__ring--two" />
              <BookOpen size={42} strokeWidth={1.2} />
            </div>
            <div className="closing-copy">
              <span className="eyebrow">Your learning space</span>
              <h2 id="closing-title">Your next lesson is one click away.</h2>
              <p>Explore the portal and see how a more connected learning day can feel.</p>
            </div>
            <a className="button button--primary" href="#courses">Explore courses <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-wrap footer-main">
          <Brand />
          <nav aria-label="Footer navigation">
            <a href="#courses">Courses</a>
            <a href="#experience">Learning experience</a>
            <a href="#how-it-works">How it works</a>
          </nav>
          <a className="footer-top" href="#top">Back to top <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
        <div className="page-wrap footer-bottom">
          <span>© {currentYear} Veltisys Learning Portal</span>
          <span>Photos & lesson preview: Unsplash and Pexels</span>
        </div>
      </footer>

      <dialog
        className="lesson-dialog"
        ref={dialogRef}
        aria-labelledby="lesson-dialog-title"
        onClose={() => {
          videoRef.current?.pause()
          setVideoOpen(false)
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeVideo()
        }}
      >
        <div className="lesson-dialog__header">
          <div><span className="eyebrow">Veltisys lesson preview</span><h2 id="lesson-dialog-title">A recorded class, on your time.</h2></div>
          <button className="dialog-close" type="button" aria-label="Close lesson preview" onClick={closeVideo}><X size={20} aria-hidden="true" /></button>
        </div>
        <video ref={videoRef} controls playsInline preload="none" poster="/images/lesson-preview.webp">
          <source src={lessonVideo} type="video/mp4" />
          Your browser does not support embedded video.
        </video>
        <p className="lesson-dialog__note">Stock footage shown as a recorded lesson preview.</p>
      </dialog>
    </div>
  )
}

export default App
