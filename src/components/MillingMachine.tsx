import { Settings, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MillingMachine() {
  return (
    <section className="relative min-h-screen py-24 bg-slate-900">
      <div className="absolute inset-0 bg-blueprint-pattern opacity-5"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/traditional-processing"
          className="inline-flex items-center space-x-2 text-slate-400 hover:text-orange-400 transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          <span>Back to Traditional Processing</span>
        </Link>

        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl mb-6">
            <Settings size={32} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Milling Machine</h1>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-400 to-red-500 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12 mb-12">
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              Milling Machine is a machining process that uses a rotating cutting tool to remove material from a workpiece. It can create flat surfaces, slots, gears, and complex shapes.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              Milling is widely used in mechanical engineering to produce precise and detailed components.
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Common Milling Operations</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-orange-400 font-semibold text-lg">Face Milling</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Cutting flat surfaces perpendicular to the tool axis. Creates smooth, flat surfaces on workpiece faces with excellent surface finish.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-orange-400 font-semibold text-lg">End Milling</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Using end mills to cut profiles, slots, and pockets. Versatile operation for creating complex contours and features.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-orange-400 font-semibold text-lg">Slot Milling</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Creating narrow channels or grooves in the workpiece. Essential for keyways, T-slots, and various mechanical features.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-orange-400 font-semibold text-lg">Drilling</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Making holes in workpieces using drill bits in the milling machine. Provides precise hole locations and perpendicularity.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-orange-400 font-semibold text-lg">Gear Cutting</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Producing gear teeth with specialized cutters. Creates precise tooth profiles for power transmission applications.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-orange-400 font-semibold text-lg">Contour Milling</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Following complex 3D paths to create intricate shapes. Used for molds, dies, and sculptured surfaces.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
            <h2 className="text-2xl font-bold text-white mb-6">Common Applications</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="text-white font-medium mb-1">Precision Components</h4>
                  <p className="text-slate-400 text-sm">Machine parts requiring tight tolerances, flat surfaces, and complex geometries with exact dimensions.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="text-white font-medium mb-1">Tooling & Dies</h4>
                  <p className="text-slate-400 text-sm">Creating molds, dies, and cutting tools with intricate details and precise surface finishes.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="text-white font-medium mb-1">Gears & Mechanical Parts</h4>
                  <p className="text-slate-400 text-sm">Producing gears, splines, keyways, and other mechanical features for power transmission systems.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
