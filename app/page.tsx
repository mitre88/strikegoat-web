import Link from "next/link";

// ─── Navigation ─────────────────────────────────────────────────────────────

function Nav() {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-[#1F1F1F] bg-[#0A0A0A]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          {/* Logo mark */}
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4ADE80]">
            <span className="text-[14px] font-black text-black">SG</span>
          </div>
          <span className="text-base font-bold text-white">Strike GOAT</span>
        </div>
        <div className="hidden items-center gap-8 sm:flex">
          <a href="#features" className="text-sm text-gray-400 transition hover:text-[#4ADE80]">
            Features
          </a>
          <a href="#techniques" className="text-sm text-gray-400 transition hover:text-[#4ADE80]">
            Techniques
          </a>
          <a href="#how-it-works" className="text-sm text-gray-400 transition hover:text-[#4ADE80]">
            How it Works
          </a>
          <Link href="/support" className="text-sm text-gray-400 transition hover:text-[#4ADE80]">
            Support
          </Link>
          <Link href="/privacy" className="text-sm text-gray-400 transition hover:text-[#4ADE80]">
            Privacy
          </Link>
        </div>
        <button
          type="button"
          disabled
          className="rounded-full bg-[#4ADE80] px-4 py-2 text-sm font-semibold text-black cursor-not-allowed opacity-80"
        >
          Download
        </button>
      </div>
    </nav>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-32 sm:pt-40">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-[#4ADE80]/5 blur-3xl" />
        <div className="absolute left-1/4 top-1/3 h-[300px] w-[300px] rounded-full bg-[#4ADE80]/8 blur-3xl" />
      </div>

      <div className="mx-auto max-w-5xl text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#4ADE80]/30 bg-[#4ADE80]/10 px-4 py-1.5">
          <span className="h-2 w-2 rounded-full bg-[#4ADE80] animate-pulse [animation-iteration-count:2]" />
          <span className="text-xs font-medium text-[#4ADE80]">iPhone Pro with LiDAR required</span>
        </div>

        <h1 className="text-5xl font-black leading-tight tracking-tight text-white sm:text-7xl lg:text-8xl">
          Train like a{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #4ADE80 0%, #22C55E 50%, #86EFAC 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            champion.
          </span>
          <br />
          <span className="text-white">Analyzed by AI.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-400 sm:text-xl">
          Strike GOAT uses your iPhone&apos;s LiDAR sensor and ARKit to analyze your soccer
          technique in real time. Point the camera at yourself while you practice and get
          instant AI-powered feedback on your form, balance, and timing.
        </p>

        {/* CTA */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <button
            type="button"
            disabled
            className="group inline-flex items-center gap-3 rounded-2xl bg-[#4ADE80] px-8 py-4 text-base font-bold text-black cursor-not-allowed opacity-80"
            style={{ boxShadow: "0 0 32px rgba(74,222,128,0.4)" }}
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            Download on App Store
          </button>
          <a
            href="#features"
            className="inline-flex items-center gap-2 rounded-2xl border border-[#1F1F1F] px-8 py-4 text-base font-medium text-gray-300 transition-all hover:border-[#4ADE80]/40 hover:text-white"
          >
            See Features
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>

        {/* App mockup visual */}
        <div className="mt-20 flex justify-center">
          <div className="relative">
            {/* Phone frame */}
            <div
              className="relative mx-auto w-[280px] rounded-[3rem] border-2 border-[#1F1F1F] bg-[#111111] p-3 sm:w-[320px]"
              style={{ boxShadow: "0 0 60px rgba(74,222,128,0.15), 0 40px 80px rgba(0,0,0,0.8)" }}
            >
              <div className="overflow-hidden rounded-[2.4rem] bg-[#0A0A0A]">
                {/* Status bar */}
                <div className="flex items-center justify-between px-6 py-3">
                  <span className="text-xs font-medium text-white">9:41</span>
                  <div className="flex items-center gap-1">
                    <div className="h-3 w-3 rounded-full bg-[#4ADE80]" />
                    <span className="text-xs text-[#4ADE80]">LiDAR Active</span>
                  </div>
                </div>

                {/* App screen simulation */}
                <div className="px-4 pb-6 pt-2">
                  {/* Header */}
                  <div className="mb-4 text-center">
                    <p className="text-xs text-gray-400">Strike GOAT</p>
                    <p className="mt-1 text-sm font-semibold text-white">Ball Strike Analysis</p>
                  </div>

                  {/* Skeleton overlay simulation */}
                  <div
                    className="relative mb-4 h-[280px] rounded-2xl bg-[#0d0d0d] overflow-hidden"
                    style={{ border: "1px solid #1F1F1F" }}
                  >
                    {/* Camera feed simulation */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0d1a0d] to-[#0A0A0A]" />

                    {/* Skeleton dots */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg viewBox="0 0 120 240" className="h-[200px] w-auto opacity-70">
                        {/* Head */}
                        <circle cx="60" cy="20" r="10" fill="none" stroke="#4ADE80" strokeWidth="2" />
                        {/* Neck */}
                        <line x1="60" y1="30" x2="60" y2="50" stroke="#4ADE80" strokeWidth="2" />
                        {/* Shoulders */}
                        <line x1="60" y1="50" x2="30" y2="70" stroke="#4ADE80" strokeWidth="2" />
                        <line x1="60" y1="50" x2="90" y2="70" stroke="#4ADE80" strokeWidth="2" />
                        {/* Arms */}
                        <line x1="30" y1="70" x2="20" y2="100" stroke="#4ADE80" strokeWidth="2" />
                        <line x1="90" y1="70" x2="100" y2="100" stroke="#4ADE80" strokeWidth="2" />
                        {/* Torso */}
                        <line x1="60" y1="50" x2="60" y2="130" stroke="#4ADE80" strokeWidth="2" />
                        {/* Hips */}
                        <line x1="60" y1="130" x2="40" y2="150" stroke="#4ADE80" strokeWidth="2" />
                        <line x1="60" y1="130" x2="80" y2="150" stroke="#4ADE80" strokeWidth="2" />
                        {/* Left leg */}
                        <line x1="40" y1="150" x2="35" y2="200" stroke="#4ADE80" strokeWidth="2" />
                        <line x1="35" y1="200" x2="30" y2="230" stroke="#4ADE80" strokeWidth="2" />
                        {/* Right leg (kicking) */}
                        <line x1="80" y1="150" x2="100" y2="185" stroke="#4ADE80" strokeWidth="2" />
                        <line x1="100" y1="185" x2="115" y2="210" stroke="#4ADE80" strokeWidth="2" />
                        {/* Joints */}
                        {[
                          [60, 20], [60, 50], [30, 70], [90, 70],
                          [20, 100], [100, 100], [60, 130],
                          [40, 150], [80, 150], [35, 200], [100, 185]
                        ].map(([cx, cy], i) => (
                          <circle key={i} cx={cx} cy={cy} r="3" fill="#4ADE80" />
                        ))}
                        {/* Ball */}
                        <circle cx="108" cy="218" r="8" fill="none" stroke="#FFFFFF" strokeWidth="2" />
                        <circle cx="108" cy="218" r="3" fill="#FFFFFF" />
                      </svg>
                    </div>

                    {/* Score overlay */}
                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="rounded-xl bg-black/60 px-3 py-2 backdrop-blur-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-400">Technique Score</span>
                          <span className="text-lg font-black text-[#4ADE80]">87</span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#1F1F1F]">
                          <div className="h-1.5 w-[87%] rounded-full bg-[#4ADE80]" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mini scores */}
                  <div className="grid grid-cols-5 gap-1">
                    {[
                      { label: "Angle", score: 90 },
                      { label: "Contact", score: 85 },
                      { label: "Follow", score: 88 },
                      { label: "Balance", score: 82 },
                      { label: "Timing", score: 91 },
                    ].map((item) => (
                      <div key={item.label} className="rounded-lg bg-[#111111] py-2 text-center" style={{ border: "1px solid #1F1F1F" }}>
                        <p className="text-[9px] text-gray-400">{item.label}</p>
                        <p className="mt-0.5 text-[11px] font-bold text-[#4ADE80]">{item.score}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div
              className="absolute -right-4 top-1/3 rounded-2xl border border-[#4ADE80]/30 bg-[#111111] px-3 py-2"
              style={{ boxShadow: "0 0 20px rgba(74,222,128,0.2)" }}
            >
              <p className="text-[10px] text-gray-400">Skill Level</p>
              <p className="text-sm font-black text-[#4ADE80]">PRO</p>
            </div>

            {/* Floating tip */}
            <div
              className="absolute -left-4 bottom-[38%] max-w-[120px] rounded-2xl border border-[#1F1F1F] bg-[#111111] px-3 py-2"
              style={{ boxShadow: "0 0 20px rgba(0,0,0,0.5)" }}
            >
              <p className="text-[10px] font-medium text-[#4ADE80]">AI Tip</p>
              <p className="mt-0.5 text-[10px] leading-tight text-gray-400">Extend your follow-through</p>
            </div>
          </div>
        </div>

        {/* Tech badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {["ARKit", "LiDAR", "Vision AI", "On-Device", "iOS 18+"].map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#1F1F1F] bg-[#111111] px-3 py-1 text-xs font-medium text-gray-400"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Features ────────────────────────────────────────────────────────────────

const features = [
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="#4ADE80" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 3.75H6A2.25 2.25 0 003.75 6v1.5M16.5 3.75H18A2.25 2.25 0 0120.25 6v1.5m0 9V18A2.25 2.25 0 0118 20.25h-1.5m-9 0H6A2.25 2.25 0 013.75 18v-1.5M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Real-time LiDAR Analysis",
    description:
      "iPhone Pro's depth sensor detects your body position with precision impossible with regular cameras. True 3D skeletal tracking.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="#4ADE80" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
      </svg>
    ),
    title: "5 Technique Modes",
    description:
      "Ball Strike, Ball Control, Dribble, Header, Shot — each with specialized scoring algorithms built for each technique's unique mechanics.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="#4ADE80" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    title: "AI Coaching Tips",
    description:
      "Personalized coaching feedback after every rep, pointing out your specific mistakes and how to fix them — like having a pro coach in your pocket.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="#4ADE80" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
    title: "Skill Scoring 0–100",
    description:
      "Get graded on every rep: Beginner → Amateur → Pro → Elite → GOAT. Watch your score climb as your technique improves.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="#4ADE80" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
    title: "Progress Tracking",
    description:
      "Charts and session history to visualize your improvement over time. See exactly how each week of training moves your scores.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="#4ADE80" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
      </svg>
    ),
    title: "Technique Breakdown",
    description:
      "5 sub-scores per rep: Approach Angle, Contact Quality, Follow-Through, Balance, and Timing — so you know exactly what to fix.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="#4ADE80" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: "Works Offline",
    description:
      "All analysis runs on-device. No internet required. No data sent anywhere. Your training stays completely private.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="#4ADE80" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
    title: "Technique Library",
    description:
      "Built-in guide with coaching tips and common mistakes for each technique. Learn the right form before you practice.",
  },
];

function Features() {
  return (
    <section id="features" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#4ADE80]">
            Features
          </p>
          <h2 className="mt-3 text-3xl font-black text-white sm:text-5xl">
            Everything you need to go from{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #4ADE80 0%, #86EFAC 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              good to GOAT
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-400">
            Strike GOAT combines cutting-edge LiDAR depth sensing with AI analysis to give
            you pro-level coaching from your pocket.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <div
              key={i}
              className="card card-hover p-6 transition-all duration-200"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#4ADE80]/10">
                {f.icon}
              </div>
              <h3 className="text-sm font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Techniques ──────────────────────────────────────────────────────────────

const techniques = [
  {
    name: "Ball Strike",
    emoji: "⚡",
    description: "Perfect your striking power and accuracy. Analysis covers foot contact point, swing arc, follow-through extension, and hip rotation.",
    metrics: ["Contact Point", "Swing Arc", "Hip Rotation", "Follow-Through"],
  },
  {
    name: "Ball Control",
    emoji: "🎯",
    description: "Master first touch and ball reception. Tracks your body positioning, cushioning angle, and weight transfer on every touch.",
    metrics: ["Body Position", "Touch Angle", "Weight Transfer", "Balance"],
  },
  {
    name: "Dribble",
    emoji: "🏃",
    description: "Improve your dribbling speed and control. Monitors cadence, ball proximity, change of direction, and center of gravity.",
    metrics: ["Ball Proximity", "CoG Height", "Direction Change", "Cadence"],
  },
  {
    name: "Header",
    emoji: "💥",
    description: "Develop safe and powerful heading. Analyzes neck position, contact zone, jump timing, and torso lean angle.",
    metrics: ["Contact Zone", "Jump Timing", "Neck Position", "Torso Lean"],
  },
  {
    name: "Shot",
    emoji: "🚀",
    description: "Maximize shot power and placement. Breaks down run-up angle, plant foot position, knee drive, and toe down at impact.",
    metrics: ["Plant Foot", "Knee Drive", "Run-up Angle", "Toe Position"],
  },
];

function Techniques() {
  return (
    <section id="techniques" className="px-6 py-24" style={{ background: "#0d0d0d" }}>
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#4ADE80]">
            Techniques
          </p>
          <h2 className="mt-3 text-3xl font-black text-white sm:text-5xl">
            5 specialized analysis modes
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-gray-400">
            Each technique has its own scoring model trained specifically for its biomechanics.
            Not a generic &quot;pose detection&quot; — real sport-specific analysis.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {techniques.map((t, i) => (
            <div
              key={i}
              className={`card p-6 transition-all duration-200 hover:border-[#4ADE80]/30 ${
                i === 4 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="text-3xl">{t.emoji}</span>
                <h3 className="text-lg font-bold text-white">{t.name}</h3>
              </div>
              <p className="text-sm leading-relaxed text-gray-400">{t.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {t.metrics.map((m) => (
                  <span
                    key={m}
                    className="rounded-full bg-[#4ADE80]/10 px-2.5 py-1 text-xs font-medium text-[#4ADE80]"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ────────────────────────────────────────────────────────────

function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Point Camera",
      description:
        "Open Strike GOAT, select your technique, and position your iPhone Pro so your full body is in frame. LiDAR activates automatically.",
    },
    {
      number: "02",
      title: "Analyze",
      description:
        "Hit record and perform your technique. The AI tracks your skeleton in real time, scoring every movement as it happens.",
    },
    {
      number: "03",
      title: "Improve",
      description:
        "Review your scores, read your AI coaching tips, and see exactly what needs work. Then go again and watch your score climb.",
    },
  ];

  return (
    <section id="how-it-works" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#4ADE80]">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-black text-white sm:text-5xl">
            Three steps to better technique
          </h2>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {steps.map((step, i) => (
            <div key={i} className="relative text-center">
              {/* Connector line */}
              {i < 2 && (
                <div className="absolute left-[calc(50%+48px)] top-8 hidden h-px w-[calc(100%-96px)] bg-gradient-to-r from-[#4ADE80]/50 to-transparent sm:block" />
              )}
              <div
                className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#4ADE80]/30 bg-[#4ADE80]/10"
                style={{ boxShadow: "0 0 20px rgba(74,222,128,0.15)" }}
              >
                <span className="text-xl font-black text-[#4ADE80]">{step.number}</span>
              </div>
              <h3 className="mb-3 text-lg font-bold text-white">{step.title}</h3>
              <p className="text-sm leading-relaxed text-gray-400">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Requirement note */}
        <div
          className="mt-16 rounded-2xl border border-[#4ADE80]/20 bg-[#4ADE80]/5 p-6 text-center"
        >
          <p className="text-sm font-semibold text-[#4ADE80]">Requirement</p>
          <p className="mt-2 text-sm text-gray-400">
            Strike GOAT requires an <strong className="text-white">iPhone Pro</strong> (iPhone 12 Pro or later)
            with a LiDAR scanner. The depth sensor is essential for accurate 3D body tracking.
            Available on iOS 18.0 and later.
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── Skill Levels ─────────────────────────────────────────────────────────────

function SkillLevels() {
  const levels = [
    { label: "Beginner", range: "0–20", color: "#6B7280" },
    { label: "Amateur", range: "21–40", color: "#60A5FA" },
    { label: "Pro", range: "41–70", color: "#A78BFA" },
    { label: "Elite", range: "71–90", color: "#FBBF24" },
    { label: "GOAT", range: "91–100", color: "#4ADE80" },
  ];

  return (
    <section className="px-6 py-24" style={{ background: "#0d0d0d" }}>
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#4ADE80]">
          Scoring System
        </p>
        <h2 className="mt-3 text-3xl font-black text-white sm:text-5xl">
          From Beginner to GOAT
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-gray-400">
          Every rep scores 0–100. The more you practice, the higher you climb.
          Can you reach GOAT level?
        </p>

        <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:gap-4">
          {levels.map((level, i) => (
            <div
              key={i}
              className="flex-1 rounded-2xl border p-4 transition-all motion-safe:hover:scale-105"
              style={{
                borderColor: `${level.color}30`,
                backgroundColor: `${level.color}08`,
              }}
            >
              <div
                className="mb-2 text-2xl font-black"
                style={{ color: level.color }}
              >
                {level.label}
              </div>
              <div className="text-sm text-gray-400">{level.range}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Privacy CTA ─────────────────────────────────────────────────────────────

function PrivacyCTA() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <div
          className="rounded-3xl border border-[#1F1F1F] bg-[#111111] p-8 text-center sm:p-12"
        >
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#4ADE80]/10">
            <svg className="h-8 w-8 text-[#4ADE80]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
          </div>
          <h2 className="text-2xl font-black text-white sm:text-3xl">
            100% Private. 100% On-Device.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-gray-400">
            No account required. No data sent to servers. All analysis happens locally on your
            iPhone using Apple&apos;s Vision framework and ARKit. Your training stays yours.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/privacy"
              className="rounded-xl border border-[#1F1F1F] bg-[#0A0A0A] px-5 py-2.5 text-sm font-medium text-gray-300 transition hover:border-[#4ADE80]/40 hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/data-protection"
              className="rounded-xl border border-[#1F1F1F] bg-[#0A0A0A] px-5 py-2.5 text-sm font-medium text-gray-300 transition hover:border-[#4ADE80]/40 hover:text-white"
            >
              Data Protection
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="border-t border-[#1F1F1F] px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4ADE80]">
                <span className="text-[14px] font-black text-black">SG</span>
              </div>
              <span className="font-bold text-white">Strike GOAT</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              Train like a champion. Analyzed by AI. Real-time LiDAR soccer technique analysis for iPhone Pro.
            </p>
            <p className="mt-4 text-xs text-gray-400">
              Requires iPhone Pro with LiDAR. iOS 18.0+
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">
              App
            </h2>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#features" className="transition hover:text-[#4ADE80]">Features</a></li>
              <li><a href="#techniques" className="transition hover:text-[#4ADE80]">Techniques</a></li>
              <li><a href="#how-it-works" className="transition hover:text-[#4ADE80]">How it Works</a></li>
              <li><Link href="/support" className="transition hover:text-[#4ADE80]">Support</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">
              Legal
            </h2>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/privacy" className="transition hover:text-[#4ADE80]">Privacy Policy</Link></li>
              <li><Link href="/data-protection" className="transition hover:text-[#4ADE80]">Data Protection</Link></li>
              <li>
                <a href="mailto:vamosmexico2018.ahm@gmail.com" className="transition hover:text-[#4ADE80]">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#1F1F1F] pt-8 sm:flex-row">
          <p className="text-xs text-gray-400">
            &copy; 2026 Alex Mitre. All rights reserved.
          </p>
          <p className="text-xs text-gray-400">
            Strike Like the GOAT! &mdash; Version 1.0
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Nav />
      <main>
        <Hero />
        <Features />
        <Techniques />
        <HowItWorks />
        <SkillLevels />
        <PrivacyCTA />
      </main>
      <Footer />
    </div>
  );
}
