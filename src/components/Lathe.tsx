import { Drill, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Lathe() {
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
            <Drill size={32} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Lathe (Turning)</h1>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-400 to-red-500 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12 mb-12">
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              Lathe (Turning) is a machining process where a workpiece rotates while a cutting tool removes material to create precise shapes. It is commonly used to make cylindrical parts such as shafts, rods, and bolts.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              Lathe machining is essential for producing accurate and symmetrical components in mechanical engineering.
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Common Lathe Operations</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-orange-400 font-semibold text-lg">Facing</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Cutting a flat surface perpendicular to the axis of rotation. Creates smooth end faces on cylindrical workpieces.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-orange-400 font-semibold text-lg">Turning</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Reducing the diameter of a workpiece by removing material along its length. The most fundamental lathe operation.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-orange-400 font-semibold text-lg">Boring</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Enlarging existing holes to precise dimensions with smooth interior surfaces. Essential for creating accurate internal diameters.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-orange-400 font-semibold text-lg">Threading</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Cutting external or internal threads on cylindrical surfaces. Creates screw threads for bolts, shafts, and threaded connections.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-orange-400 font-semibold text-lg">Grooving</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Cutting narrow channels or recesses in the workpiece. Used for O-ring seats, snap ring grooves, and part separation.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-orange-400 font-semibold text-lg">Knurling</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Creating a textured pattern on the surface for improved grip. Common on tool handles and adjustment knobs.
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
                  <h4 className="text-white font-medium mb-1">Shafts & Rods</h4>
                  <p className="text-slate-400 text-sm">Precision cylindrical components for transmitting rotational motion in machines and equipment.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="text-white font-medium mb-1">Bolts & Fasteners</h4>
                  <p className="text-slate-400 text-sm">Threaded components for mechanical assemblies requiring precise thread dimensions and surface finish.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="text-white font-medium mb-1">Bushings & Sleeves</h4>
                  <p className="text-slate-400 text-sm">Cylindrical components with precise internal and external diameters for bearings and rotating assemblies.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
