import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, Code2, Award, Briefcase, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    step: '01',
    role: 'Curious Student',
    title: 'Starting With Fundamentals',
    description:
      'You arrive with ambition and curiosity—building your foundation in Python, core logic, and structured problem solving.',
    badge: 'Foundation Track',
    icon: BookOpen,
    color: '#38BDF8',
  },
  {
    step: '02',
    role: 'Hands-On Builder',
    title: 'Shipping Real Projects',
    description:
      'Through Full Stack, AI & Machine Learning, and Cloud labs, theory turns into deployed applications and a live GitHub portfolio.',
    badge: 'Studio Projects',
    icon: Code2,
    color: '#14B8A6',
  },
  {
    step: '03',
    role: 'Interview-Ready Graduate',
    title: 'Mastering Technical Panels',
    description:
      '1-on-1 mock interviews, executive communication coaching, and architecture reviews sharpen your confidence.',
    badge: 'Career Readiness',
    icon: Award,
    color: '#0D9488',
  },
  {
    step: '04',
    role: 'Professional Employee',
    title: 'Leading in Global Teams',
    description:
      'You step into your new role—equipped with production skills, industry mentorship, and measurable career growth.',
    badge: 'Hired & Thriving',
    icon: Briefcase,
    color: '#0B1F3A',
  },
];

function drawScrollCinema(ctx, width, height, p) {
  ctx.clearRect(0, 0, width, height);

  // Soft editorial paper background
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#F8FAFC');
  bg.addColorStop(1, '#E0F2FE');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const cx = width / 2;
  const cy = height / 2;

  // Expanding orbital rings (PaperDrops / ContraLabs feel)
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(cx, cy, 70 + i * 42 + Math.sin(p * Math.PI * 2 + i) * 6, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(20, 184, 166, ${0.14 - i * 0.03})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Floating Paper-Drop Skill Cards
  const tags = ['Python', 'React & TS', 'AI / ML', 'Cloud', 'Hired!'];
  tags.forEach((tag, i) => {
    const angle = p * Math.PI * 1.5 + (i * Math.PI * 2) / tags.length;
    const radius = 115 + Math.sin(p * Math.PI + i) * 14;
    const tx = cx + Math.cos(angle) * radius;
    const ty = cy + Math.sin(angle) * (radius * 0.58);

    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate(Math.sin(p * 4 + i) * 0.08);
    ctx.fillStyle = i === tags.length - 1 && p > 0.72 ? '#0B1F3A' : '#FFFFFF';
    ctx.shadowColor = 'rgba(11, 31, 58, 0.1)';
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.roundRect(-38, -14, 76, 28, 14);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = i === tags.length - 1 && p > 0.72 ? '#2DD4BF' : '#0B1F3A';
    ctx.font = '600 11px "DM Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tag, 0, 1);
    ctx.restore();
  });

  // Central Character Morph: Student -> Professional Employee
  ctx.save();
  ctx.translate(cx, cy + 8);

  // Shoulders / Attire morphs from casual hoodie (#38BDF8) to tailored blazer (#0B1F3A)
  const isPro = p > 0.55;
  ctx.fillStyle = isPro ? '#0B1F3A' : '#38BDF8';
  ctx.beginPath();
  ctx.roundRect(-42, 16, 84, 52, [24, 24, 8, 8]);
  ctx.fill();

  // Tie / Collar accent when Professional
  if (isPro) {
    ctx.fillStyle = '#14B8A6';
    ctx.beginPath();
    ctx.moveTo(0, 18);
    ctx.lineTo(-6, 46);
    ctx.lineTo(0, 56);
    ctx.lineTo(6, 46);
    ctx.closePath();
    ctx.fill();
  }

  // Head
  ctx.fillStyle = '#FDE68A';
  ctx.beginPath();
  ctx.arc(0, -10, 24, 0, Math.PI * 2);
  ctx.fill();

  // Graduation / Achievement Halo at 100%
  if (p > 0.75) {
    ctx.strokeStyle = '#14B8A6';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -10, 32, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

export function CareerScrollStory() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const [activeStage, setActiveStage] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    drawScrollCinema(ctx, rect.width, rect.height, progress);
  }, [progress]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 25%',
        end: 'bottom 75%',
        scrub: 0.5,
        onUpdate: (self) => {
          setProgress(self.progress);
          const idx = Math.min(STAGES.length - 1, Math.floor(self.progress * STAGES.length));
          setActiveStage(idx);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = STAGES[activeStage];
  const Icon = current.icon;

  return (
    <section
      ref={sectionRef}
      id="career-transformation"
      aria-label="Student to Professional Employee Scroll Journey"
      style={{
        paddingBlock: '96px',
        background: 'linear-gradient(180deg, #ffffff 0%, #f4f8fb 50%, #ffffff 100%)',
        borderTop: '1px solid rgba(11, 31, 58, 0.08)',
        borderBottom: '1px solid rgba(11, 31, 58, 0.08)',
      }}
    >
      <div className="page-wrap" style={{ maxWidth: '1200px', marginInline: 'auto', paddingInline: '24px' }}>
        <div style={{ textAlign: 'center', maxWidth: '680px', marginInline: 'auto', marginBottom: '48px' }}>
          <p
            style={{
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#0D9488',
              marginBottom: '10px',
            }}
          >
            SCROLL-DRIVEN TRANSFORMATION
          </p>
          <h2
            style={{
              fontFamily: "'Fraunces', Georgia, serif",
              fontSize: 'clamp(30px, 4vw, 46px)',
              lineHeight: 1.12,
              color: '#0B1F3A',
              margin: 0,
            }}
          >
            From Student to Professional Employee
          </h2>
          <p style={{ marginTop: '14px', color: '#475569', fontSize: '15px', lineHeight: 1.7 }}>
            Scroll through the four milestones that turn classroom curiosity into a high-impact
            technology career.
          </p>
        </div>

        {/* Scroll Progress Track */}
        <div
          style={{
            height: '4px',
            width: '100%',
            background: '#E2E8F0',
            borderRadius: '999px',
            overflow: 'hidden',
            marginBottom: '36px',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${Math.max(8, progress * 100)}%`,
              background: 'linear-gradient(90deg, #38BDF8, #14B8A6, #0B1F3A)',
              transition: 'width 0.15s ease-out',
            }}
          />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px',
            alignItems: 'center',
          }}
        >
          {/* Left: Scroll-Scrubbed Canvas Video + Stage Info */}
          <div
            style={{
              position: 'relative',
              borderRadius: '28px',
              overflow: 'hidden',
              background: '#ffffff',
              border: '1px solid rgba(11, 31, 58, 0.1)',
              boxShadow: '0 24px 60px rgba(11, 31, 58, 0.08)',
            }}
          >
            <canvas
              ref={canvasRef}
              style={{ width: '100%', height: '270px', display: 'block' }}
            />
            <div style={{ padding: '24px 28px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '5px 12px',
                    borderRadius: '999px',
                    fontSize: '11px',
                    fontWeight: 600,
                    background: 'rgba(20, 184, 166, 0.12)',
                    color: '#0D9488',
                  }}
                >
                  <Sparkles size={13} />
                  {current.badge}
                </span>
                <span style={{ fontSize: '12px', fontWeight: 700, color: '#94A3B8' }}>
                  STAGE {current.step} / 04
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: current.color,
                    color: '#ffffff',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={20} />
                </div>
                <h3 style={{ margin: 0, fontSize: '21px', fontFamily: "'Fraunces', Georgia, serif", color: '#0B1F3A' }}>
                  {current.title}
                </h3>
              </div>

              <p style={{ margin: '12px 0 0', fontSize: '14px', lineHeight: 1.65, color: '#475569' }}>
                {current.description}
              </p>
            </div>
          </div>

          {/* Right: 4-Step Editorial Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {STAGES.map((stage, idx) => {
              const isActive = idx === activeStage;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => {
                    setActiveStage(idx);
                    setProgress((idx + 0.5) / STAGES.length);
                  }}
                  style={{
                    textAlign: 'left',
                    padding: '18px 22px',
                    borderRadius: '18px',
                    border: isActive ? '1.5px solid #14B8A6' : '1px solid #E2E8F0',
                    background: isActive ? '#ffffff' : 'rgba(255,255,255,0.65)',
                    boxShadow: isActive ? '0 12px 30px rgba(20, 184, 166, 0.12)' : 'none',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                  }}
                >
                  <div>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: isActive ? '#0D9488' : '#94A3B8' }}>
                      {stage.step} · {stage.role}
                    </span>
                    <div style={{ fontSize: '16px', fontWeight: 600, color: '#0B1F3A', marginTop: '2px' }}>
                      {stage.title}
                    </div>
                  </div>
                  <span
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: isActive ? '#14B8A6' : '#CBD5E1',
                      flexShrink: 0,
                    }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
