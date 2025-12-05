import { Settings, Cog, Box } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900"></div>

      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 animate-spin-slow">
          <Settings size={80} className="text-cyan-400" />
        </div>
        <div className="absolute top-40 right-20 animate-spin-slower">
          <Cog size={120} className="text-blue-400" />
        </div>
        <div className="absolute bottom-32 left-1/4 animate-spin-slow">
          <Box size={60} className="text-cyan-300" />
        </div>
        <div className="absolute bottom-20 right-1/3 animate-spin-slower">
          <Settings size={100} className="text-blue-300" />
        </div>
      </div>

      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-block mb-6">
          <div className="flex items-center justify-center space-x-2 text-cyan-400 text-sm font-medium mb-4">
            <div className="w-12 h-0.5 bg-cyan-400"></div>
            <span>MECHANICAL DESIGN ENGINEER</span>
            <div className="w-12 h-0.5 bg-cyan-400"></div>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          Jian-Hua Lin
        </h1>

        <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          Engineer specializing in <span className="text-cyan-400 font-semibold">Solid Mechanics & Design</span>
        </p>

        <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-400">
          <div className="flex items-center space-x-2 bg-slate-800/50 px-4 py-2 rounded-full backdrop-blur-sm border border-slate-700">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
            <span>Precision Engineering</span>
          </div>
          <div className="flex items-center space-x-2 bg-slate-800/50 px-4 py-2 rounded-full backdrop-blur-sm border border-slate-700">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            <span>Problem Solving</span>
          </div>
          <div className="flex items-center space-x-2 bg-slate-800/50 px-4 py-2 rounded-full backdrop-blur-sm border border-slate-700">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
            <span>Technical Communication</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-slate-600 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-cyan-400 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
