import { FileText, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MechanicalDrawing() {
  return (
    <section className="relative min-h-screen py-24 bg-slate-900">
      <div className="absolute inset-0 bg-blueprint-pattern opacity-5"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/#projects"
          className="inline-flex items-center space-x-2 text-slate-400 hover:text-cyan-400 transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          <span>Back to Projects</span>
        </Link>

        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl mb-6">
            <FileText size={32} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Mechanical Drawing</h1>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-500 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12 mb-12">
            <p className="text-lg text-slate-300 leading-relaxed">
              Mechanical Drawing involves creating precise 2D and 3D representations of mechanical parts and systems. It communicates dimensions, shapes, and design details needed for manufacturing. Mechanical drawings are essential for turning engineering ideas into clear, accurate, and buildable designs.
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12 mb-12 overflow-hidden">
            <img
              src="/images/img19.png"
              alt="Mechanical Drawing"
              className="w-full h-auto rounded-lg"
            />
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
            <h2 className="text-2xl font-bold text-white mb-6">Key Components</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-cyan-400 font-semibold text-lg">Dimensions & Tolerances</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Precise measurements and tolerance specifications that define acceptable ranges for manufacturing accuracy.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-cyan-400 font-semibold text-lg">Views & Projections</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Multiple orthographic views showing top, front, side, and sectional perspectives for complete understanding.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-cyan-400 font-semibold text-lg">Symbol Standards</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Industry-standard symbols and annotations following ISO and ANSI conventions for universal comprehension.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-cyan-400 font-semibold text-lg">Material Specifications</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Clear designation of materials, surface finishes, and special treatment requirements for manufacturing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
