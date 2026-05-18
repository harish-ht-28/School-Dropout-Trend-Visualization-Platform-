import Header from "@/components/dashboard/header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen bg-slate-900 dark:bg-slate-950 overflow-hidden flex flex-col">
      {/* Enhanced Background Pattern */}
      <div className="fixed inset-0 bg-slate-900 dark:bg-slate-950 pointer-events-none z-0">
        {/* Base Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950" />

        {/* Animated gradient orbs for depth */}
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          {/* Define gradients */}
          <defs>
            <radialGradient id="glow1" cx="20%" cy="30%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.05" />
            </radialGradient>
            <radialGradient id="glow2" cx="80%" cy="70%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#0c4a6e" stopOpacity="0.04" />
            </radialGradient>
            <radialGradient id="glow3" cx="50%" cy="50%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#3730a3" stopOpacity="0.02" />
            </radialGradient>
          </defs>

          {/* Glow circles */}
          <circle cx="20%" cy="30%" r="600" fill="url(#glow1)" />
          <circle cx="80%" cy="70%" r="500" fill="url(#glow2)" />
          <circle cx="50%" cy="50%" r="700" fill="url(#glow3)" />
        </svg>

        {/* Decorative Educational Elements - Abstract Shapes */}
        <svg className="absolute inset-0 w-full h-full opacity-40" preserveAspectRatio="none">
          <defs>
            <pattern id="educationPattern" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
              {/* Subtle diagonal lines representing growth/progress */}
              <line x1="0" y1="0" x2="100" y2="100" stroke="rgba(59, 130, 246, 0.1)" strokeWidth="1" />
              <line x1="100" y1="0" x2="200" y2="100" stroke="rgba(6, 182, 212, 0.08)" strokeWidth="1" />
              <line x1="0" y1="100" x2="100" y2="200" stroke="rgba(139, 92, 246, 0.08)" strokeWidth="1" />
              {/* Subtle circles representing students/connections */}
              <circle cx="50" cy="50" r="3" fill="rgba(59, 130, 246, 0.15)" />
              <circle cx="150" cy="100" r="2" fill="rgba(6, 182, 212, 0.12)" />
              <circle cx="100" cy="150" r="2.5" fill="rgba(139, 92, 246, 0.12)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#educationPattern)" />
        </svg>

        {/* Floating Academic Elements - Subtle backdrop elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Top-left learning icon area */}
          <div className="absolute top-20 left-20 w-48 h-48 bg-gradient-to-br from-blue-500/5 to-transparent rounded-full blur-3xl" />

          {/* Top-right growth indicator */}
          <div className="absolute top-40 right-32 w-64 h-64 bg-gradient-to-tl from-cyan-500/5 to-transparent rounded-full blur-3xl" />

          {/* Bottom-center achievement area */}
          <div className="absolute bottom-32 left-1/2 w-96 h-96 bg-gradient-to-t from-purple-500/5 via-transparent to-transparent rounded-full blur-3xl -translate-x-1/2" />

          {/* Subtle accent elements */}
          <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-blue-500/10 rounded-lg blur-sm transform rotate-45" />
          <div className="absolute bottom-1/3 right-1/4 w-40 h-24 border border-cyan-500/8 rounded-full blur-sm" />
        </div>

        {/* Mesh for data flow representation */}
        <svg className="absolute inset-0 w-full h-full opacity-20" preserveAspectRatio="none">
          <defs>
            <linearGradient id="meshGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>

          {/* Organic mesh lines */}
          <path d="M 0,0 Q 300,100 600,50 T 1200,200" stroke="url(#meshGrad)" strokeWidth="0.5" fill="none" opacity="0.4" />
          <path d="M 0,300 Q 400,200 800,250 T 1400,150" stroke="url(#meshGrad)" strokeWidth="0.5" fill="none" opacity="0.3" />
          <path d="M 1400,0 Q 900,200 400,400" stroke="url(#meshGrad)" strokeWidth="0.5" fill="none" opacity="0.3" />
          <path d="M 0,600 Q 350,500 700,600 T 1400,500" stroke="url(#meshGrad)" strokeWidth="0.5" fill="none" opacity="0.25" />
        </svg>
      </div>

      {/* Content */}
      <Header />
      <main className="flex-1 overflow-auto relative z-10">
        {children}
      </main>
    </div>
  );
}
