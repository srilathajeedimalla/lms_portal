import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    number: '01',
    title: 'Your Career Journey Starts Here.',
    copy: 'Discover the right course for your future.',
    image: '/images/career-discover.jpg',
    annotation: 'Explore courses',
  },
  {
    number: '02',
    title: 'Enroll in Your Future.',
    copy: 'Choose your course and take the first step towards your career.',
    image: '/images/career-enroll.jpg',
    annotation: 'Enrollment confirmed',
  },
  {
    number: '03',
    title: 'Learn More. Grow More.',
    copy: 'Upgrade your skills through expert-led training and practical learning.',
    image: '/images/career-learn.jpg',
    annotation: '85% course progress',
  },
  {
    number: '04',
    title: 'Turn Skills into Experience.',
    copy: 'Build projects, test your knowledge and become industry-ready.',
    image: '/images/career-project.jpg',
    annotation: 'Project approved',
  },
  {
    number: '05',
    title: 'Prepare. Perform. Crack the Interview.',
    copy: 'Build confidence and get ready for your next opportunity.',
    image: '/images/career-interview.jpg',
    annotation: 'Interview cleared',
  },
  {
    number: '06',
    title: 'Your Skills. Your Career. Your Success.',
    copy: 'Turn your learning journey into a professional career.',
    image: '/images/career-hired.jpg',
    annotation: 'Offer accepted',
  },
];

function CareerScene({ index }) {
  return (
    <div className="career-photo-film">
      <div className="career-photo-film__frame">
        <img src={STAGES[index].image} alt={STAGES[index].title} />
        <span className="career-photo-film__shade" />
        <span className="career-photo-film__timecode">CHAPTER {STAGES[index].number} · 00:{String(index * 12 + 8).padStart(2, '0')}</span>
        <span className="career-photo-film__record"><i /> LIVE JOURNEY</span>
        <span className="career-photo-film__annotation">
          <i />
          {STAGES[index].annotation}
        </span>
        <span className="career-photo-film__corner career-photo-film__corner--tl" />
        <span className="career-photo-film__corner career-photo-film__corner--tr" />
        <span className="career-photo-film__corner career-photo-film__corner--bl" />
        <span className="career-photo-film__corner career-photo-film__corner--br" />
      </div>
      <div className="career-photo-film__timeline" aria-hidden="true">
        {STAGES.map((stage, stageIndex) => (
          <span className={stageIndex === index ? 'is-current' : ''} key={stage.number} />
        ))}
      </div>
    </div>
  );
}

export function CareerScrollStory() {
  const sectionRef = useRef(null);
  const [activeStage, setActiveStage] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined;

    const context = gsap.context(() => {
      const section = sectionRef.current;
      const visuals = gsap.utils.toArray('[data-career-visual]', section);
      const copy = gsap.utils.toArray('[data-career-copy]', section);
      const stages = copy;

      gsap.set(stages, { autoAlpha: 0, y: 24 });
      gsap.set(visuals, { autoAlpha: 0, scale: 0.94, y: 18 });
      gsap.set(copy, { autoAlpha: 0, y: 24 });
      gsap.set(stages[0], { autoAlpha: 1, y: 0 });
      gsap.set(visuals[0], { autoAlpha: 1, scale: 1, y: 0 });
      gsap.set(copy[0], { autoAlpha: 1, y: 0 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=560%',
          scrub: 0.7,
          pin: '.career-transformation__sticky',
          pinSpacing: true,
          invalidateOnRefresh: true,
          onUpdate: (instance) => {
            setActiveStage(Math.min(STAGES.length - 1, Math.floor(instance.progress * STAGES.length)));
          },
        },
      });

      stages.forEach((stage, index) => {
        const visual = visuals[index];
        const text = copy[index];
        const at = index * 0.92;

        if (index > 0) timeline.to(stages[index - 1], { autoAlpha: 0, y: -18, duration: 0.24 }, at);
        if (index > 0) timeline.to(visuals[index - 1], { autoAlpha: 0, scale: 1.03, duration: 0.24 }, at);
        if (index > 0) timeline.to(copy[index - 1], { autoAlpha: 0, y: -18, duration: 0.24 }, at);

        timeline.to(stage, { autoAlpha: 1, y: 0, duration: 0.34 }, at + 0.12);
        timeline.to(visual, { autoAlpha: 1, scale: 1, y: 0, duration: 0.34 }, at + 0.12);
        timeline.to(text, { autoAlpha: 1, y: 0, duration: 0.34 }, at + 0.12);

        if (index < STAGES.length - 1) {
          timeline.add(() => {}, at + 0.46);
        }
      });

      timeline.fromTo(
        '.career-transformation__progress-fill',
        { scaleX: 0 },
        { scaleX: 1, duration: timeline.duration(), ease: 'none' },
        0,
      );
    }, sectionRef);

    return () => context.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined;

    const section = sectionRef.current;
    let frameId;
    let userPaused = false;
    let started = false;
    let lastTime = 0;

    const pause = () => {
      userPaused = true;
    };

    const advance = (time) => {
      if (!started || userPaused) return;
      const rect = section.getBoundingClientRect();
      const isInSection = rect.top <= 1 && rect.bottom > window.innerHeight;

      if (isInSection) {
        const elapsed = lastTime ? Math.min(32, time - lastTime) : 16;
        window.scrollBy(0, elapsed * 0.16);
        lastTime = time;
      }

      if (rect.bottom <= window.innerHeight + 2) {
        started = false;
        return;
      }

      frameId = window.requestAnimationFrame(advance);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started && !userPaused) {
        started = true;
        lastTime = 0;
        frameId = window.requestAnimationFrame(advance);
      }
    }, { threshold: 0.55 });

    section.addEventListener('wheel', pause, { passive: true });
    section.addEventListener('touchstart', pause, { passive: true });
    section.addEventListener('pointerdown', pause, { passive: true });
    window.addEventListener('keydown', pause);
    observer.observe(section);

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
      section.removeEventListener('wheel', pause);
      section.removeEventListener('touchstart', pause);
      section.removeEventListener('pointerdown', pause);
      window.removeEventListener('keydown', pause);
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="career-transformation"
      className="career-transformation"
      aria-labelledby="career-transformation-title"
    >
      <div className="career-transformation__sticky">
        <div className="career-transformation__glow" aria-hidden="true" />
        <div className="career-transformation__topline">
          <span><Sparkles size={14} aria-hidden="true" /> Student career journey</span>
          <span>{String(activeStage + 1).padStart(2, '0')} / 06</span>
        </div>

        <div className="career-transformation__canvas">
          <div className="career-transformation__copy-layer" aria-live="polite">
            {STAGES.map((stage, index) => (
              <div
                className="career-transformation__copy"
                data-career-copy
                key={stage.number}
                aria-hidden={index !== activeStage}
              >
                <span className="career-transformation__stage-number">{stage.number}</span>
                <h2 id={index === 0 ? 'career-transformation-title' : undefined}>{stage.title}</h2>
                <p>{stage.copy}</p>
              </div>
            ))}
          </div>

          <div className="career-transformation__visual-layer" aria-hidden="true">
            {STAGES.map((stage, index) => {
              return (
                <div className={`career-transformation__visual career-transformation__visual--${index + 1}`} data-career-visual key={stage.number}>
                  <CareerScene index={index} />
                </div>
              );
            })}
          </div>
        </div>

        <div className="career-transformation__footer">
          <div className="career-transformation__steps" aria-label="Career transformation stages">
            {STAGES.map((stage, index) => (
              <span className={index === activeStage ? 'is-active' : ''} key={stage.number}>
                {stage.number}
              </span>
            ))}
          </div>
          <p>{activeStage === STAGES.length - 1 ? 'Enroll Today. Upskill Tomorrow. Get Hired for Your Future.' : 'Scroll to move forward · Scroll up to revisit'}</p>
        </div>
        <div className="career-transformation__progress" aria-hidden="true">
          <span className="career-transformation__progress-fill" />
        </div>
      </div>
    </section>
  );
}
