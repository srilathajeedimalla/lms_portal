import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, BookOpen, Briefcase, Code2, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    number: '01',
    role: 'Curious student',
    title: 'Build the fundamentals',
    description: 'Start with Python, core logic, and structured problem solving.',
    badge: 'Foundation track',
    icon: BookOpen,
  },
  {
    number: '02',
    role: 'Hands-on learner',
    title: 'Turn lessons into projects',
    description: 'Practice full-stack, AI, and cloud concepts through guided labs.',
    badge: 'Studio projects',
    icon: Code2,
  },
  {
    number: '03',
    role: 'Interview-ready graduate',
    title: 'Strengthen your readiness',
    description: 'Use mock interviews, feedback, and portfolio reviews to prepare.',
    badge: 'Career readiness',
    icon: Award,
  },
  {
    number: '04',
    role: 'Professional employee',
    title: 'Apply skills with confidence',
    description: 'Bring your project experience into a professional team and keep growing.',
    badge: 'Illustrative career path',
    icon: Briefcase,
  },
];

export function CareerScrollStory() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [progress, setProgress] = useState(0);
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
      const video = videoRef.current;
      const chapters = gsap.utils.toArray('[data-career-stage]', section);

      gsap.fromTo(
        '[data-career-reveal]',
        { y: 24, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 82%', once: true },
        },
      );

      const updateStage = (index) => {
        chapters.forEach((chapter, chapterIndex) => {
          chapter.classList.toggle('is-active', chapterIndex === index);
          if (chapterIndex === index) chapter.setAttribute('aria-current', 'step');
          else chapter.removeAttribute('aria-current');
        });
      };

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top 45%',
        end: 'bottom 55%',
        scrub: 0.55,
        onUpdate: (instance) => {
          setProgress(instance.progress);
          const next = Math.min(STAGES.length - 1, Math.floor(instance.progress * STAGES.length));
          updateStage(next);

          if (video && video.readyState >= 2 && Number.isFinite(video.duration)) {
            const target = Math.min(video.duration - 0.04, instance.progress * video.duration);
            if (Math.abs(video.currentTime - target) > 0.035) video.currentTime = target;
          }
        },
      });

      const loadVideo = () => {
        if (video && video.preload !== 'auto') {
          video.preload = 'auto';
          video.load();
        }
      };
      const loadTrigger = ScrollTrigger.create({
        trigger: section,
        start: 'top bottom+=220',
        once: true,
        onEnter: loadVideo,
      });

      updateStage(0);
      trigger.update();
      return () => loadTrigger.kill();
    }, sectionRef);

    return () => context.revert();
  }, [reducedMotion]);

  const activeStage = Math.min(STAGES.length - 1, Math.floor(progress * STAGES.length));
  const current = STAGES[activeStage];
  const Icon = current.icon;

  return (
    <section
      ref={sectionRef}
      id="career-transformation"
      className="career-transformation"
      aria-labelledby="career-transformation-title"
    >
      <div className="page-wrap">
        <div className="career-transformation__heading" data-career-reveal>
          <span className="eyebrow">Student to professional · illustrative path</span>
          <h2 id="career-transformation-title">Watch skills become real-world confidence.</h2>
          <p>
            Follow an illustrative learning path from first lesson to professional work.
            Course completion supports growth, but employment depends on each learner’s goals and opportunities.
          </p>
        </div>

        <div className="career-transformation__progress" data-career-reveal aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>

        <div className="career-transformation__story">
          <div className="career-transformation__media" data-career-reveal>
            <div className="career-transformation__frame">
              {reducedMotion ? (
                <img src="/videos/student-to-professional-poster.jpg" alt="Illustrative learning journey from student to professional" />
              ) : (
                <video
                  ref={videoRef}
                  muted
                  loop={false}
                  playsInline
                  preload="none"
                  poster="/videos/student-to-professional-poster.jpg"
                  aria-label="Illustrative student-to-professional course journey"
                >
                  <source src="/videos/student-to-professional.mp4" type="video/mp4" />
                </video>
              )}
              <span className="career-transformation__stamp">
                <Sparkles size={13} aria-hidden="true" />
                {current.badge}
              </span>
            </div>
            <div className="career-transformation__current" aria-live="polite">
              <span className="career-transformation__icon"><Icon size={19} aria-hidden="true" /></span>
              <div>
                <small>{current.role}</small>
                <strong>{current.title}</strong>
              </div>
            </div>
          </div>

          <div className="career-transformation__chapters">
            {STAGES.map((stage, index) => {
              const StageIcon = stage.icon;
              return (
                <button
                  className={`career-transformation__chapter${index === activeStage ? ' is-active' : ''}`}
                  data-career-stage
                  key={stage.number}
                  type="button"
                  aria-current={index === activeStage ? 'step' : undefined}
                  onClick={() => {
                    setProgress((index + 0.5) / STAGES.length);
                    if (videoRef.current && Number.isFinite(videoRef.current.duration)) {
                      videoRef.current.currentTime = ((index + 0.5) / STAGES.length) * videoRef.current.duration;
                    }
                  }}
                >
                  <span className="career-transformation__chapter-number">{stage.number}</span>
                  <span className="career-transformation__chapter-icon"><StageIcon size={18} aria-hidden="true" /></span>
                  <div>
                    <small>{stage.role}</small>
                    <h3>{stage.title}</h3>
                    <p>{stage.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
