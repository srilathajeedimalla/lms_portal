import { useId } from 'react'

export function LearningJourneyIllustration() {
  const id = useId().replace(/:/g, '')

  return (
    <div className="learning-journey" aria-label="Animated LMS student learning journey">
      <svg viewBox="0 0 760 620" role="img" aria-labelledby={`${id}-title ${id}-desc`}>
        <title id={`${id}-title`}>A connected student learning journey</title>
        <desc id={`${id}-desc`}>
          A laptop dashboard connects live classes, course progress, assignments, quizzes,
          study materials, certificates and student achievements.
        </desc>
        <defs>
          <linearGradient id={`${id}-screen`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#f3f8ff" />
          </linearGradient>
          <linearGradient id={`${id}-blue`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4b87ff" />
            <stop offset="1" stopColor="#6d58dc" />
          </linearGradient>
          <linearGradient id={`${id}-teal`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#27c7b8" />
            <stop offset="1" stopColor="#168f92" />
          </linearGradient>
          <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffd76a" />
            <stop offset="1" stopColor="#d99032" />
          </linearGradient>
          <filter id={`${id}-shadow`} x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#243d62" floodOpacity=".18" />
          </filter>
          <filter id={`${id}-soft-glow`} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
          <clipPath id={`${id}-laptop-screen`}>
            <rect x="229" y="152" width="302" height="198" rx="16" />
          </clipPath>
        </defs>

        <g className="learning-journey__ambient" aria-hidden="true">
          <circle cx="380" cy="304" r="204" fill="#dbeaff" opacity=".28" />
          <circle cx="380" cy="304" r="170" fill="none" stroke="#82aef4" strokeWidth="1" strokeDasharray="5 12" opacity=".34" />
          <circle cx="380" cy="304" r="244" fill="#eef7ff" opacity=".42" />
        </g>

        <g className="learning-journey__path" aria-hidden="true">
          <path
            d="M116 304 C116 163 226 88 380 88 C534 88 644 163 644 304 C644 445 534 520 380 520 C226 520 116 445 116 304"
            fill="none"
            stroke="#a9c8f2"
            strokeWidth="2"
            strokeDasharray="9 11"
            opacity=".55"
          />
          <path
            className="learning-journey__draw-path"
            d="M116 304 C116 163 226 88 380 88 C534 88 644 163 644 304 C644 445 534 520 380 520 C226 520 116 445 116 304"
            fill="none"
            stroke={`url(#${id}-blue)`}
            strokeWidth="3"
            strokeLinecap="round"
            pathLength="100"
          />
          <circle className="learning-journey__traveler learning-journey__traveler--one" r="7" fill="#4d87f6">
            <animateMotion dur="12s" repeatCount="indefinite" path="M116 304 C116 163 226 88 380 88 C534 88 644 163 644 304 C644 445 534 520 380 520 C226 520 116 445 116 304" />
          </circle>
          <circle className="learning-journey__traveler learning-journey__traveler--two" r="5" fill="#20b9aa">
            <animateMotion dur="12s" begin="-4s" repeatCount="indefinite" path="M116 304 C116 163 226 88 380 88 C534 88 644 163 644 304 C644 445 534 520 380 520 C226 520 116 445 116 304" />
          </circle>
          <circle className="learning-journey__traveler learning-journey__traveler--three" r="4" fill="#b06fd9">
            <animateMotion dur="12s" begin="-8s" repeatCount="indefinite" path="M116 304 C116 163 226 88 380 88 C534 88 644 163 644 304 C644 445 534 520 380 520 C226 520 116 445 116 304" />
          </circle>
        </g>

        <g className="learning-journey__laptop" filter={`url(#${id}-shadow)`}>
          <ellipse cx="380" cy="376" rx="190" ry="30" fill="#5e75a5" opacity=".12" />
          <rect x="207" y="130" width="346" height="236" rx="28" fill="#dbe7f6" />
          <rect x="216" y="139" width="328" height="218" rx="20" fill="#17283f" />
          <rect x="229" y="152" width="302" height="198" rx="16" fill={`url(#${id}-screen)`} />
          <g clipPath={`url(#${id}-laptop-screen)`}>
            <rect x="229" y="152" width="302" height="198" fill={`url(#${id}-screen)`} />
            <rect x="229" y="152" width="302" height="37" fill="#eef4ff" />
            <circle cx="246" cy="170" r="4" fill="#ef6b7d" />
            <circle cx="258" cy="170" r="4" fill="#f2c45d" />
            <circle cx="270" cy="170" r="4" fill="#48c8ad" />
            <rect x="294" y="164" width="96" height="12" rx="6" fill="#dde8f7" />
            <rect x="247" y="205" width="62" height="128" rx="10" fill="#ffffff" />
            <circle cx="278" cy="223" r="13" fill="#dfeafe" />
            <rect x="258" y="244" width="40" height="5" rx="2.5" fill="#b8c8df" />
            <rect x="258" y="258" width="31" height="5" rx="2.5" fill="#d5deec" />
            <rect x="258" y="272" width="36" height="5" rx="2.5" fill="#d5deec" />
            <rect x="258" y="286" width="28" height="5" rx="2.5" fill="#d5deec" />
            <rect x="322" y="204" width="189" height="46" rx="12" fill="#ffffff" />
            <rect x="336" y="216" width="72" height="7" rx="3.5" fill="#344966" />
            <rect x="336" y="230" width="116" height="5" rx="2.5" fill="#c1cee0" />
            <rect x="322" y="263" width="90" height="70" rx="12" fill="#ffffff" />
            <rect x="422" y="263" width="89" height="70" rx="12" fill="#ffffff" />
            <circle cx="350" cy="286" r="15" fill="#dff7f2" />
            <path d="M344 286l4 4 8-9" fill="none" stroke="#1eaa9d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="337" y="312" width="54" height="5" rx="2.5" fill="#d4deec" />
            <rect x="437" y="280" width="58" height="7" rx="3.5" fill="#344966" />
            <rect x="437" y="294" width="48" height="5" rx="2.5" fill="#c8d3e2" />
            <rect x="437" y="310" width="58" height="5" rx="2.5" fill="#e2e8f0" />
          </g>
          <path d="M184 357h392l-28 31H212z" fill="#c7d5e7" />
          <path d="M184 357h392l-10 12H194z" fill="#edf3fa" />
          <rect x="337" y="358" width="86" height="8" rx="4" fill="#bccae0" />
        </g>

        <g className="learning-journey__live-card" filter={`url(#${id}-shadow)`}>
          <rect x="49" y="205" width="168" height="106" rx="18" fill="#ffffff" stroke="#dbe6f6" />
          <rect x="62" y="218" width="61" height="48" rx="10" fill="#273b57" />
          <circle cx="92" cy="239" r="10" fill="#f5c39d" />
          <path d="M80 253c3-9 21-9 24 0" fill="#7a4d3d" />
          <rect x="72" y="235" width="40" height="26" rx="12" fill="#f2ad88" />
          <circle cx="92" cy="239" r="9" fill="#f5c39d" />
          <path d="M80 236c2-9 20-10 24 0" fill="#5c3b34" />
          <circle cx="112" cy="228" r="5" fill="#ff5d66" />
          <rect x="133" y="220" width="68" height="7" rx="3.5" fill="#344966" />
          <rect x="133" y="233" width="49" height="5" rx="2.5" fill="#b8c8dc" />
          <rect x="62" y="278" width="142" height="20" rx="10" fill="#eef7ff" />
          <circle cx="75" cy="288" r="6" fill="#36bfb1" />
          <path d="M72 288l2 2 4-5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
          <text x="86" y="291" fill="#536981" fontSize="8" fontWeight="700">Live class · 12:30</text>
        </g>

        <g className="learning-journey__course-card" filter={`url(#${id}-shadow)`}>
          <rect x="542" y="168" width="168" height="126" rx="18" fill="#ffffff" stroke="#dbe6f6" />
          <rect x="557" y="184" width="34" height="34" rx="10" fill="#e8efff" />
          <path d="M565 193h18v16h-18z" fill="#6b83d9" opacity=".35" />
          <path d="M570 189v24M579 189v24" stroke="#536fd1" strokeWidth="3" />
          <text x="601" y="196" fill="#344966" fontSize="9" fontWeight="700">Course progress</text>
          <text x="601" y="211" fill="#7d8da2" fontSize="7">UI/UX foundations</text>
          <rect x="557" y="239" width="138" height="8" rx="4" fill="#edf1f7" />
          <rect className="learning-journey__course-progress" x="557" y="239" width="138" height="8" rx="4" fill={`url(#${id}-blue)`} />
          <text x="557" y="263" fill="#536981" fontSize="7" fontWeight="700">68% complete</text>
          <text x="664" y="263" fill="#536981" fontSize="7" fontWeight="700">12 / 18 lessons</text>
        </g>

        <g className="learning-journey__assignment-card" filter={`url(#${id}-shadow)`}>
          <rect x="43" y="372" width="182" height="92" rx="18" fill="#ffffff" stroke="#dbe6f6" />
          <rect x="58" y="387" width="38" height="38" rx="11" fill="#e5f7f4" />
          <path d="M67 396h20v20H67z" fill="none" stroke="#22a99d" strokeWidth="2" rx="3" />
          <path d="M72 406l5 5 10-12" fill="none" stroke="#22a99d" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="108" y="400" fill="#344966" fontSize="9" fontWeight="700">Assignment</text>
          <text x="108" y="414" fill="#7d8da2" fontSize="7">Submitted successfully</text>
          <rect x="58" y="438" width="152" height="11" rx="5.5" fill="#edf1f7" />
          <rect x="58" y="438" width="152" height="11" rx="5.5" fill="#35bea9" />
          <circle className="learning-journey__complete-tick" cx="204" cy="386" r="15" fill="#22aa99" />
          <path className="learning-journey__complete-tick" d="M198 386l4 4 8-9" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <g className="learning-journey__quiz-card" filter={`url(#${id}-shadow)`}>
          <rect x="536" y="356" width="178" height="112" rx="18" fill="#ffffff" stroke="#dbe6f6" />
          <text x="551" y="379" fill="#344966" fontSize="9" fontWeight="700">Quick knowledge check</text>
          <text x="551" y="394" fill="#7d8da2" fontSize="7">Choose the correct answer</text>
          <g transform="translate(551 408)">
            <rect width="148" height="19" rx="9.5" fill="#f1f5fa" />
            <circle cx="11" cy="9.5" r="5" fill="#fff" stroke="#b7c7db" />
            <text x="22" y="12" fill="#536981" fontSize="7">Responsive learning</text>
          </g>
          <g className="learning-journey__answer" transform="translate(551 432)">
            <rect width="148" height="19" rx="9.5" fill="#e8f8f5" stroke="#39b9a7" />
            <circle cx="11" cy="9.5" r="5" fill="#27b39f" />
            <path d="M8 9.5l2 2 4-5" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
            <text x="22" y="12" fill="#1d756d" fontSize="7" fontWeight="700">Personal learning path</text>
          </g>
        </g>

        <g className="learning-journey__book" filter={`url(#${id}-shadow)`}>
          <rect x="192" y="477" width="126" height="82" rx="18" fill="#ffffff" stroke="#dbe6f6" />
          <path d="M220 497c15-8 26-5 35 3v38c-9-8-20-11-35-3z" fill="#dfe8ff" stroke="#6e87d6" strokeWidth="2" />
          <path d="M255 500c9-8 20-11 35-3v38c-15-8-26-5-35 3z" fill="#e6f7f4" stroke="#22a99d" strokeWidth="2" />
          <path d="M255 500v38" stroke="#65799b" strokeWidth="2" />
          <rect x="210" y="544" width="90" height="5" rx="2.5" fill="#edf1f7" />
        </g>

        <g className="learning-journey__certificate" filter={`url(#${id}-shadow)`}>
          <g className="learning-journey__certificate-sheet">
            <rect x="442" y="492" width="138" height="86" rx="16" fill="#ffffff" stroke="#dbe6f6" />
            <rect x="452" y="502" width="118" height="66" rx="10" fill="#fffdf7" stroke="#ead89f" />
            <circle cx="511" cy="523" r="13" fill={`url(#${id}-gold)`} />
            <path d="M511 514l2.5 5.5 6 1-4.5 4 1 6-5-3-5 3 1-6-4.5-4 6-1z" fill="#fff7d8" />
            <rect x="474" y="543" width="74" height="5" rx="2.5" fill="#d9c99d" />
            <rect x="487" y="554" width="48" height="4" rx="2" fill="#eadfbb" />
          </g>
          <circle className="learning-journey__cert-glow" cx="511" cy="523" r="32" fill="#f7c75d" opacity=".24" filter={`url(#${id}-soft-glow)`} />
        </g>

        <g className="learning-journey__avatar" filter={`url(#${id}-shadow)`}>
          <circle cx="675" cy="99" r="31" fill="#ffffff" stroke="#dbe6f6" />
          <circle cx="675" cy="96" r="13" fill="#f1bd99" />
          <path d="M660 93c2-17 28-17 30 0-5-6-10-8-15-8-6 0-11 3-15 8" fill="#3f2f2d" />
          <path d="M653 124c4-13 13-20 22-20s18 7 22 20" fill="#27aa9d" />
          <circle cx="693" cy="82" r="7" fill="#ffffff" stroke="#35baa9" strokeWidth="3" />
          <path d="M690 82l2 2 4-5" fill="none" stroke="#35baa9" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        <g className="learning-journey__particles" aria-hidden="true">
          <circle cx="480" cy="490" r="4" fill="#f2c45d" />
          <circle cx="496" cy="474" r="3" fill="#e49a63" />
          <circle cx="526" cy="479" r="5" fill="#b06fd9" />
          <circle cx="540" cy="455" r="3" fill="#45c2b4" />
          <circle cx="457" cy="463" r="3" fill="#4d87f6" />
        </g>

        <g className="learning-journey__status" aria-hidden="true">
          <rect x="94" y="86" width="92" height="44" rx="14" fill="#ffffff" stroke="#dbe6f6" />
          <circle cx="112" cy="108" r="10" fill="#e8f8f5" />
          <path d="M108 108l3 3 6-7" fill="none" stroke="#22a99d" strokeWidth="2" strokeLinecap="round" />
          <text x="129" y="105" fill="#344966" fontSize="7" fontWeight="700">Goal reached</text>
          <text x="129" y="117" fill="#7d8da2" fontSize="6">Keep going!</text>
        </g>
      </svg>
    </div>
  )
}
