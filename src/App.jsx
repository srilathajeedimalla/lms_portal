import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Bell,
  BookOpen,
  BrainCircuit,
  CalendarDays,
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

const navigation = [
  ['Overview', '#overview'],
  ['Courses', '#courses'],
  ['Learning experience', '#learning-experience'],
  ['How it works', '#journey'],
  ['About us', '#about'],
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

const courseCategories = ['All courses', 'Technology', 'Programming', 'Data Science', 'Web Development']

const courses = [
  {
    title: 'Full-stack development',
    category: 'Web Development',
    description: 'Build modern web experiences from interface to API.',
    detail: '8 modules · 24 lessons',
    image: '/images/learning-laptop.webp',
    imageAlt: 'Learner working on a laptop in a bright study space',
    icon: Code2,
  },
  {
    title: 'Python for practical problem-solving',
    category: 'Programming',
    description: 'Start with the essentials, then turn ideas into useful tools.',
    detail: '6 modules · 18 lessons',
    image: '/images/classroom.webp',
    imageAlt: 'A modern classroom prepared for a learning session',
    icon: BrainCircuit,
  },
  {
    title: 'Data analytics foundations',
    category: 'Data Science',
    description: 'Read data, uncover patterns, and tell a clearer story.',
    detail: '5 modules · 16 lessons',
    image: '/images/data-analytics.webp',
    imageAlt: 'A laptop displaying charts and data visualizations',
    icon: FileText,
  },
  {
    title: 'Cloud computing essentials',
    category: 'Technology',
    description: 'Understand the building blocks behind dependable services.',
    detail: '4 modules · 12 lessons',
    image: '/images/cloud-network.webp',
    imageAlt: 'A digital globe representing connected cloud services',
    icon: Cloud,
  },
]

const learningSteps = [
  {
    number: '01',
    title: 'Discover',
    copy: 'Explore courses and identify the skills you want to build next.',
    icon: Search,
    image: '/images/learning-laptop.webp',
    imageAlt: 'Learner exploring a course on a laptop',
    color: 'lilac',
  },
  {
    number: '02',
    title: 'Learn',
    copy: 'Move through structured lessons and return to ideas when you need them.',
    icon: CirclePlay,
    image: '/images/lesson-preview.webp',
    imageAlt: 'A recorded lesson ready to play',
    color: 'blue',
  },
  {
    number: '03',
    title: 'Practice',
    copy: 'Apply new ideas in assignments, activities, and practical projects.',
    icon: ClipboardCheck,
    image: '/images/study-group.webp',
    imageAlt: 'Learners working together on a project',
    color: 'peach',
  },
  {
    number: '04',
    title: 'Achieve',
    copy: 'See your progress, mark milestones, and choose what to learn next.',
    icon: Award,
    image: '/images/learning-path.webp',
    imageAlt: 'A visual learning path with progress markers',
    color: 'lavender',
  },
]

const experienceChapters = [
  {
    number: '01',
    title: 'Structured video lessons',
    copy: 'Pick up a class where you left off, then revisit the ideas that matter.',
    label: 'RECORDED LESSON · 12:48',
    image: '/images/lesson-preview.webp',
    imageAlt: 'Recorded lesson preview',
    icon: CirclePlay,
  },
  {
    number: '02',
    title: 'Resources within reach',
    copy: 'Keep reading, reference material, and course notes close to each lesson.',
    label: 'COURSE MATERIALS · REFERENCE',
    image: '/images/classroom.webp',
    imageAlt: 'A prepared learning space',
    icon: FileText,
  },
  {
    number: '03',
    title: 'Practice with purpose',
    copy: 'Use short assessments and practical work to turn ideas into skills.',
    label: 'PRACTICE · ASSIGNMENT',
    image: '/images/study-group.webp',
    imageAlt: 'Learners collaborating on an assignment',
    icon: ClipboardCheck,
  },
  {
    number: '04',
    title: 'Progress you can understand',
    copy: 'See how far you have come and choose a useful next step.',
    label: 'LEARNING JOURNEY · SAMPLE',
    image: '/images/learning-path.webp',
    imageAlt: 'A visual learning path with progress markers',
    icon: Award,
  },
]

function Brand() {
  return (
    <a className="brand" href="#overview" aria-label="Aurelia Learning Portal, home">
      <span className="brand__mark" aria-hidden="true"><BookOpen size={19} strokeWidth={2} /></span>
      <span className="brand__name"><strong>Aurelia</strong><small>Learning Portal</small></span>
    </a>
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
        <p className="portal-preloader__brand">Aurelia <span>Learning Portal</span></p>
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
          <span>Aurelia <b>learn</b></span>
        </div>
        <div className="portal-topbar__tools">
          <div className="portal-search"><Search size={14} aria-hidden="true" /><span>Search learning</span><kbd>⌘ K</kbd></div>
          <span className="portal-icon-button" aria-hidden="true"><Bell size={16} /><i /></span>
          <span className="avatar avatar--small" aria-label="Sample learner profile">AC</span>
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
            <span><b>Alex Chen</b><small>Sample learner</small></span>
            <ChevronDown size={14} aria-hidden="true" />
          </div>
        </aside>
        <div className="portal-main">
          <div className="portal-greeting">
            <div>
              <p className="portal-overline">YOUR LEARNING · SAMPLE PREVIEW</p>
              <p className="portal-greeting__title">{currentView.welcome}</p>
              <p>{currentView.subtitle}</p>
            </div>
            <span className="portal-date"><CalendarDays size={14} aria-hidden="true" /> This week <ChevronDown size={13} aria-hidden="true" /></span>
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
              <button className="portal-lesson-image" type="button" onClick={onPreview} aria-label="Play recorded lesson preview">
                <img src="/images/lesson-preview.webp" alt="" />
                <span className="portal-lesson-image__play"><Play size={17} fill="currentColor" aria-hidden="true" /></span>
                <span className="portal-lesson-image__length"><Clock3 size={12} aria-hidden="true" /> 12:48</span>
                <span className="portal-lesson-image__type">RECORDED LESSON</span>
              </button>
              <div className="portal-lesson-footer">
                <div><b>{currentView.lesson}</b><span>{currentView.note}</span></div>
                <button className="portal-continue" type="button" onClick={onPreview} aria-label="Continue the lesson preview">
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
              <div className={`portal-progress-track${isAssessment ? ' portal-progress-track--complete' : ''}`} aria-hidden="true"><span /></div>
            </div>
            <div className="portal-side-stack">
              <div className="portal-week-card">
                <div className="portal-mini-heading"><span>YOUR WEEK</span><span aria-hidden="true"><ArrowUpRight size={14} /></span></div>
                <div className="week-number">04<span>h</span> <small>20m</small></div>
                <p>Learning time <span>Sample data</span></p>
                <div className="week-chart" aria-label="Illustrative weekly learning activity">
                  {[34, 52, 40, 78, 60, 92, 48].map((height, index) => (
                    <span className={index === 5 ? 'is-today' : ''} style={{ '--bar-height': `${height}%`, '--bar-delay': `${index * 70}ms` }} key={index}><i /></span>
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

function CourseCard({ course, onPreview }) {
  const Icon = course.icon

  return (
    <article className="course-card">
      <button className="course-card__image" type="button" onClick={onPreview} aria-label={`Preview ${course.title}`}>
        <img src={course.image} alt={course.imageAlt} loading="lazy" />
        <span className="course-card__image-icon"><Icon size={18} aria-hidden="true" /></span>
        <span className="course-card__image-index" aria-hidden="true">AURELIA / COURSE</span>
        <span className="course-card__play"><Play size={14} fill="currentColor" aria-hidden="true" /></span>
      </button>
      <div className="course-card__body">
        <div className="course-card__meta"><span>{course.category}</span><span>{course.detail}</span></div>
        <h3>{course.title}</h3>
        <p>{course.description}</p>
        <button className="course-card__link" type="button" onClick={onPreview}>
          Explore course <ArrowUpRight size={15} aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}

function App() {
  const pageRef = useRef(null)
  const dialogRef = useRef(null)
  const videoRef = useRef(null)
  const galleryRef = useRef(null)
  const scrollRefreshRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All courses')
  const [galleryProgress, setGalleryProgress] = useState(0)
  const [videoOpen, setVideoOpen] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [preloaderVisible, setPreloaderVisible] = useState(true)
  const [preloaderLeaving, setPreloaderLeaving] = useState(false)

  const visibleCourses = activeCategory === 'All courses'
    ? courses
    : courses.filter((course) => course.category === activeCategory)

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24)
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
    galleryRef.current?.scrollTo({ left: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  }, [activeCategory, reducedMotion])

  const closeMenu = () => setMenuOpen(false)
  const openVideo = () => setVideoOpen(true)
  const closeVideo = () => {
    videoRef.current?.pause()
    setVideoOpen(false)
  }

  const updateGalleryProgress = (event) => {
    const { scrollLeft, scrollWidth, clientWidth } = event.currentTarget
    const maxScroll = scrollWidth - clientWidth
    setGalleryProgress(maxScroll > 0 ? scrollLeft / maxScroll : 1)
  }

  return (
    <div className="site-shell" ref={pageRef}>
      {preloaderVisible && <PortalPreloader leaving={preloaderLeaving} />}
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true"><span data-scroll-progress /></div>

      <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
        <div className="page-wrap nav-wrap">
          <Brand />
          <nav className={`primary-nav${menuOpen ? ' primary-nav--open' : ''}`} id="main-navigation" aria-label="Main navigation">
            {navigation.map(([label, href]) => (
              <a key={href} href={href} onClick={closeMenu} data-nav-link>{label}</a>
            ))}
            <div className="mobile-nav-actions">
              <a href="#portal" onClick={closeMenu}>Sign in <ArrowUpRight size={15} aria-hidden="true" /></a>
              <a href="#courses" onClick={closeMenu}>Get started <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
          </nav>
          <div className="header-actions">
            <a className="header-signin" href="#portal">Sign in</a>
            <a className="button button--primary" href="#courses">Get started <ArrowRight size={15} aria-hidden="true" /></a>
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
        <section className="editorial-hero" id="overview" aria-labelledby="hero-title">
          <div className="hero-orbit hero-orbit--large" aria-hidden="true" />
          <div className="hero-orbit hero-orbit--small" aria-hidden="true" />
          <div className="page-wrap editorial-hero__inner">
            <div className="editorial-hero__copy">
              <p className="hero-kicker"><span className="live-dot" /> LEARNING, WITH ROOM TO GROW <span className="kicker-demo">SAMPLE</span></p>
              <h1 id="hero-title" className="hero-title">
                <span className="hero-title-line"><span data-hero-line>Learning Is More</span></span>
                <span className="hero-title-line"><span data-hero-line>Than Just</span></span>
                <span className="hero-title-line hero-title-line--accent"><span data-hero-line>Education.</span></span>
              </h1>
              <p className="hero-lead">Discover new skills, explore practical knowledge, and build your future with a smarter learning experience.</p>
              <div className="hero-actions">
                <a className="button button--primary" href="#courses">Explore courses <ArrowRight size={17} aria-hidden="true" /></a>
                <a className="button button--secondary" href="#portal">Start learning <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
              <p className="hero-note">One thoughtful place for courses, lessons, practice, and progress.</p>
            </div>
            <div className="hero-stage" data-hero-stage>
              <div className="hero-stage__wash" aria-hidden="true" />
              <div className="hero-stage__reel">
                {reducedMotion ? (
                  <img src="/videos/lms-scroll-poster.jpg" alt="" />
                ) : (
                  <video autoPlay muted loop playsInline preload="metadata" poster="/videos/lms-scroll-poster.jpg" aria-hidden="true" tabIndex={-1}>
                    <source src="/videos/lms-scroll-preview.mp4" type="video/mp4" />
                  </video>
                )}
              </div>
              <div className="hero-stage__tile hero-stage__tile--image" data-hero-float>
                <img src="/images/data-analytics.webp" alt="" fetchPriority="high" />
                <span>Read the patterns</span>
              </div>
              <div className="hero-stage__tile hero-stage__tile--lesson" data-hero-float>
                <span className="hero-stage__lesson-icon"><Play size={13} fill="currentColor" aria-hidden="true" /></span>
                <span><b>Make time for what matters.</b><small>A lesson at a time</small></span>
              </div>
              <div className="hero-stage__edition">AURELIA<br />LEARNING<br /><span>01 — 04</span></div>
              <span className="hero-stage__caption">A connected learning day, in motion.</span>
            </div>
          </div>
          <a className="hero-scroll" href="#about"><span>SCROLL TO EXPLORE</span><span className="hero-scroll__line" /></a>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="page-wrap">
            <div className="section-intro about-intro">
              <div>
                <span className="eyebrow">Learning that meets you where you are</span>
                <h2 id="about-title">A New Way to Experience Learning.</h2>
              </div>
              <p>Learning is not a straight line. Aurelia brings the lesson, the practice, and the next step into one considered space.</p>
            </div>
            <div className="pillar-grid">
              <article className="pillar">
                <div className="pillar__image pillar__image--one" data-reveal-image>
                  <img src="/images/classroom.webp" alt="A prepared classroom for a focused learning session" loading="lazy" />
                  <span className="pillar__image-mark">A / 01</span>
                </div>
                <div className="pillar__body">
                  <span className="pillar__number">01</span>
                  <div><h3>Learn at Your Own Pace</h3><p>Access structured courses and make room for learning on your schedule.</p></div>
                </div>
              </article>
              <article className="pillar pillar--offset">
                <div className="pillar__image pillar__image--two" data-reveal-image>
                  <img src="/images/study-group.webp" alt="Learners sharing ideas around a project" loading="lazy" />
                  <span className="pillar__image-mark">A / 02</span>
                </div>
                <div className="pillar__body">
                  <span className="pillar__number">02</span>
                  <div><h3>Practice What You Learn</h3><p>Build practical knowledge through assignments, activities, and projects.</p></div>
                </div>
              </article>
              <article className="pillar">
                <div className="pillar__image pillar__image--three" data-reveal-image>
                  <img src="/images/learning-path.webp" alt="A visual learning path with progress markers" loading="lazy" />
                  <span className="pillar__image-mark">A / 03</span>
                </div>
                <div className="pillar__body">
                  <span className="pillar__number">03</span>
                  <div><h3>Track Your Progress</h3><p>Understand your learning journey and find a clear next step.</p></div>
                </div>
              </article>
            </div>
          </div>
          <span className="about-section__ghost" aria-hidden="true">LEARN</span>
        </section>

        <section className="courses-section" id="courses" aria-labelledby="courses-title">
          <div className="page-wrap">
            <div className="section-intro courses-intro">
              <div>
                <span className="eyebrow">The sample course library</span>
                <h2 id="courses-title">Explore What You Can Learn.</h2>
              </div>
              <p>Browse the four course examples already in this portal preview. Course data is illustrative, not connected to a live catalog.</p>
            </div>
            <div className="course-controls">
              <div className="course-filters" role="group" aria-label="Filter sample courses">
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
              <span className="course-count">{String(visibleCourses.length).padStart(2, '0')} / {String(courses.length).padStart(2, '0')} COURSES</span>
            </div>
            <div className="course-rail" ref={galleryRef} onScroll={updateGalleryProgress} tabIndex={0} role="region" aria-label="Sample course gallery">
              <div className="course-track">
                {visibleCourses.map((course, index) => (
                  <div className="course-track__item" key={course.title} style={{ '--course-index': index }}>
                    <CourseCard course={course} onPreview={openVideo} />
                  </div>
                ))}
              </div>
            </div>
            <div className="course-rail-footer">
              <span>Scroll to explore the course previews</span>
              <div className="course-rail-progress" aria-hidden="true"><span style={{ transform: `scaleX(${galleryProgress})` }} /></div>
              <span className="course-rail-arrows" aria-hidden="true">← <span>→</span></span>
            </div>
          </div>
        </section>

        <section className="analytics-section" aria-labelledby="analytics-title">
          <div className="page-wrap analytics-wrap">
            <div className="analytics-heading">
              <div>
                <span className="eyebrow">A clearer view of the work</span>
                <h2 id="analytics-title">See Your Learning Journey in Motion.</h2>
              </div>
              <p>Progress is easier to act on when it is easy to understand.</p>
            </div>
            <div className="analytics-board">
              <div className="analytics-board__header">
                <span>LEARNING OVERVIEW</span>
                <span className="sample-stamp"><i /> ILLUSTRATIVE SAMPLE DATA</span>
              </div>
              <div className="analytics-metrics">
                <article className="analytics-metric">
                  <span className="analytics-metric__label">Courses in this preview</span>
                  <strong><span data-count="4" data-count-pad="2">04</span></strong>
                  <small>Across four sample subjects</small>
                </article>
                <article className="analytics-metric">
                  <span className="analytics-metric__label">Active learner profile</span>
                  <strong><span data-count="1" data-count-pad="2">01</span></strong>
                  <small>One illustrative student account</small>
                </article>
                <article className="analytics-metric">
                  <span className="analytics-metric__label">Completed lessons</span>
                  <strong><span data-count="16" data-count-pad="2">16</span></strong>
                  <small>Example progress, not live data</small>
                </article>
                <article className="analytics-metric">
                  <span className="analytics-metric__label">Learning time this week</span>
                  <strong>04<em>h</em> 20<em>m</em></strong>
                  <small>Sample learner dashboard</small>
                </article>
              </div>
              <div className="analytics-visuals">
                <div className="analytics-chart analytics-chart--bars">
                  <div className="analytics-chart__top">
                    <div><span className="analytics-chart__label">WEEKLY ACTIVITY</span><h3>A little progress, every day.</h3></div>
                    <span className="analytics-chart__period">ILLUSTRATIVE · 7 DAYS</span>
                  </div>
                  <div className="activity-chart" role="img" aria-label="Illustrative weekly learning activity chart">
                    <div className="activity-chart__grid" aria-hidden="true"><i /><i /><i /></div>
                    <div className="activity-chart__bars">
                      {[34, 52, 40, 78, 60, 92, 48].map((height, index) => (
                        <div className={`activity-chart__bar${index === 5 ? ' is-highlighted' : ''}`} key={index}>
                          <i data-chart-bar style={{ '--bar-height': `${height}%` }} />
                          <span>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="analytics-chart analytics-chart--progress">
                  <div className="analytics-chart__top">
                    <div><span className="analytics-chart__label">COURSE PROGRESS</span><h3>Full-stack development</h3></div>
                    <span className="analytics-chart__period">SAMPLE ACCOUNT</span>
                  </div>
                  <div className="progress-chart">
                    <div className="progress-ring">
                      <svg viewBox="0 0 120 120" role="img" aria-label="Sample course progress: 68 percent">
                        <circle className="progress-ring__track" cx="60" cy="60" r="49" />
                        <circle className="progress-ring__value" cx="60" cy="60" r="49" data-progress-ring="68" />
                      </svg>
                      <div><strong><span data-count="68">68</span>%</strong><small>complete</small></div>
                    </div>
                    <div className="progress-chart__detail">
                      <span><i className="progress-dot progress-dot--violet" />Lessons and practice</span>
                      <span><i className="progress-dot progress-dot--blue" />Next up: lesson 08</span>
                      <div className="progress-chart__line" aria-hidden="true"><span /></div>
                      <small>Illustrative learner progress</small>
                    </div>
                  </div>
                </div>
              </div>
              <div className="analytics-board__foot"><span>Designed to make next steps visible.</span><span>Values shown are sample data.</span></div>
            </div>
          </div>
        </section>

        <section className="journey-section" id="journey" aria-labelledby="journey-title">
          <div className="page-wrap journey-heading">
            <div>
              <span className="eyebrow">A path with a next step</span>
              <h2 id="journey-title">From Your First Lesson to Your Next Achievement.</h2>
            </div>
            <p>One connected journey. Four moments that turn curiosity into confidence.</p>
          </div>
          <div className="journey-pin" data-journey-pin>
            <div className="journey-track" data-journey-track>
              {learningSteps.map(({ number, title, copy, icon: Icon, image, imageAlt, color }) => (
                <article className={`journey-step journey-step--${color}`} data-journey-step key={number}>
                  <div className="journey-step__copy">
                    <span className="journey-step__number">{number} <i /> JOURNEY</span>
                    <Icon className="journey-step__icon" size={25} strokeWidth={1.5} aria-hidden="true" />
                    <h3>{title}</h3>
                    <p>{copy}</p>
                    <span className="journey-step__more">AURELIA LEARNING PATH <ArrowRight size={14} aria-hidden="true" /></span>
                  </div>
                  <div className="journey-step__visual">
                    <img src={image} alt={imageAlt} loading="lazy" />
                    <span className="journey-step__image-index">{number} / 04</span>
                  </div>
                </article>
              ))}
            </div>
            <div className="journey-progress" aria-hidden="true">
              <span className="journey-progress__line"><i data-journey-progress /></span>
              <span className="journey-progress__label">01 <i /> 04</span>
            </div>
          </div>
        </section>

        <section className="experience-section" id="learning-experience" aria-labelledby="experience-title">
          <div className="page-wrap">
            <div className="section-intro experience-intro">
              <div>
                <span className="eyebrow">Designed around the way learning happens</span>
                <h2 id="experience-title">Everything You Need to Keep Moving Forward.</h2>
              </div>
              <p>Lessons, resources, and practice work together—so the next useful step is never far away.</p>
            </div>
            <div className="experience-story">
              <div className="experience-story__sticky">
                <div className="experience-visuals">
                  {experienceChapters.map(({ number, title, label, image, imageAlt, icon: Icon }) => (
                    <div className="experience-visual" data-experience-visual key={number}>
                      <img src={image} alt={imageAlt} loading="lazy" />
                      <div className="experience-visual__shade" />
                      <span className="experience-visual__index">{number} / 04</span>
                      <span className="experience-visual__play"><Icon size={19} aria-hidden="true" /></span>
                      <div className="experience-visual__note"><span>{label}</span><strong>{title}</strong></div>
                    </div>
                  ))}
                  <div className="experience-visual__folio"><BookOpen size={16} aria-hidden="true" /> AURELIA / LEARNING NOTES</div>
                </div>
              </div>
              <div className="experience-chapters">
                {experienceChapters.map(({ number, title, copy, icon: Icon }) => (
                  <article className="experience-chapter" data-experience-chapter key={number}>
                    <span className="experience-chapter__number">{number}</span>
                    <div className="experience-chapter__copy">
                      <Icon size={19} aria-hidden="true" />
                      <h3>{title}</h3>
                      <p>{copy}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className="dashboard-preview" id="portal">
              <div className="dashboard-preview__intro">
                <div><span className="eyebrow">Your learning space</span><h3>A clearer view of what comes next.</h3></div>
                <p>Explore the interactive sample dashboard. Its courses and learner details are illustrative.</p>
              </div>
              <div className="dashboard-preview__frame"><PortalDashboard onPreview={openVideo} /></div>
            </div>
          </div>
        </section>

        <section className="stories-section" aria-labelledby="stories-title">
          <div className="page-wrap stories-layout">
            <div className="stories-heading">
              <span className="eyebrow">An example learner story</span>
              <h2 id="stories-title">Learning That Moves People Forward.</h2>
              <p>Every learner brings a different goal. A good learning space helps make the next step feel possible.</p>
            </div>
            <article className="sample-story">
              <div className="sample-story__image">
                <img src="/images/study-group.webp" alt="Illustrative stock image for the sample learner story" loading="lazy" />
                <span>ILLUSTRATIVE PROFILE</span>
              </div>
              <div className="sample-story__quote">
                <span className="sample-story__mark" aria-hidden="true">“</span>
                <blockquote>“I can pick up where I left off, see what is next, and make steady progress one lesson at a time.”</blockquote>
                <div className="sample-story__byline">
                  <span className="sample-story__avatar" aria-hidden="true">AC</span>
                  <span><strong>Alex Chen</strong><small>Sample learner profile · not a real testimonial</small></span>
                  <span className="sample-story__course"><Award size={16} aria-hidden="true" /> 68% through a sample course</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="closing-section" id="start" aria-labelledby="closing-title">
          <div className="closing-art" aria-hidden="true">
            <span className="closing-art__orbit closing-art__orbit--one" />
            <span className="closing-art__orbit closing-art__orbit--two" />
            <span className="closing-art__book"><BookOpen size={44} strokeWidth={1.15} /></span>
            <span className="closing-art__spark closing-art__spark--one" />
            <span className="closing-art__spark closing-art__spark--two" />
          </div>
          <div className="page-wrap closing-inner">
            <div className="closing-copy">
              <span className="eyebrow">Keep becoming</span>
              <h2 id="closing-title">Your Next Chapter Starts Here.</h2>
              <p>Build new skills, discover new opportunities, and take the next step in your learning journey.</p>
              <div className="closing-actions">
                <a className="button button--light" href="#courses">Explore courses <ArrowRight size={16} aria-hidden="true" /></a>
                <a className="closing-link" href="#portal">Join Aurelia <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
            </div>
            <span className="closing-edition" aria-hidden="true">AURELIA<br />2026 — 01</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-wrap footer-top">
          <div className="footer-brand-block">
            <Brand />
            <p>A considered learning space for courses, lessons, practice, and progress.</p>
          </div>
          <div className="footer-links">
            <div><span>EXPLORE</span><a href="#about">About Aurelia</a><a href="#courses">Courses</a><a href="#journey">How it works</a></div>
            <div><span>YOUR LEARNING</span><a href="#learning-experience">Learning experience</a><a href="#portal">Student portal preview</a><a href="#start">Get started</a></div>
          </div>
          <a className="footer-signin" href="#portal">Sign in <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
        <div className="page-wrap footer-bottom">
          <span>© {currentYear} Aurelia Learning Portal</span>
          <span>Sample learning experience · Course and learner data are illustrative.</span>
          <a href="#overview">Back to top ↑</a>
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
          <div><span className="eyebrow">Aurelia lesson preview</span><h2 id="lesson-dialog-title">A recorded class, on your time.</h2></div>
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
