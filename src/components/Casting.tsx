import { Flame, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Casting() {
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
            <Flame size={32} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Casting</h1>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-400 to-red-500 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12 mb-12">
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              Casting is a manufacturing process where molten material is poured into a mold and allowed to solidify into a desired shape. It is ideal for creating complex parts that are difficult to make with machining.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              Common methods include sand casting, die casting, and investment casting, used in industries like automotive, aerospace, and machinery.
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Common Casting Methods</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-orange-400 font-semibold text-lg">Sand Casting</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Uses sand molds to create metal castings. Versatile and cost-effective for both small and large production runs. Suitable for complex geometries and various metals.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-orange-400 font-semibold text-lg">Die Casting</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Forces molten metal under high pressure into steel molds. Produces high-volume parts with excellent dimensional accuracy and smooth surface finish.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-orange-400 font-semibold text-lg">Investment Casting</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Creates a wax pattern coated with ceramic material. Delivers exceptional detail and precision for complex, intricate parts with tight tolerances.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-orange-400 font-semibold text-lg">Permanent Mold Casting</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Uses reusable metal molds for repeated casting cycles. Provides better dimensional control and surface finish compared to sand casting.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
            <h2 className="text-2xl font-bold text-white mb-6">Key Applications</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="text-white font-medium mb-1">Automotive Industry</h4>
                  <p className="text-slate-400 text-sm">Engine blocks, cylinder heads, transmission cases, and various structural components.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="text-white font-medium mb-1">Aerospace</h4>
                  <p className="text-slate-400 text-sm">Turbine blades, structural brackets, and precision components requiring high strength-to-weight ratios.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="text-white font-medium mb-1">Machinery & Equipment</h4>
                  <p className="text-slate-400 text-sm">Pump housings, valve bodies, gear cases, and industrial machine components.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
