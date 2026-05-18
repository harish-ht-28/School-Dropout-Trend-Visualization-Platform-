import { BarChart3 } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-700/50 bg-gradient-to-r from-slate-800 via-slate-800 to-slate-900 dark:from-slate-900 dark:via-blue-900/20 dark:to-slate-900 backdrop-blur-xl shadow-2xl">
      {/* Gradient line at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600" />

      <div className="max-w-full px-6 md:px-10 py-5 flex items-center justify-between">
        {/* Logo and Branding */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            {/* Animated Icon Background */}
            <div className="relative w-11 h-11 bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-600 rounded-xl flex items-center justify-center shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-300 group cursor-pointer">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-xl opacity-0 group-hover:opacity-30 blur-lg transition-opacity duration-300" />
              <BarChart3 className="w-6 h-6 text-white relative z-10" />
            </div>

            <div className="flex flex-col">
              <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
                Analytics Hub
              </h1>
              <p className="text-xs font-medium text-slate-400">Student Dropout Analysis</p>
            </div>
          </div>
        </div>

        {/* Spacer */}
        <div className="flex-1"></div>

        {/* Right Side Info */}
        <div className="hidden sm:block text-right">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest letter-spacing-1">Last Updated</p>
          <p className="text-sm font-semibold text-blue-300">Today</p>
        </div>
      </div>
    </header>
  );
}
