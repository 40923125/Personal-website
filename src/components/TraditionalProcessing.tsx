import { Hammer, Flame, Drill, Settings, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TraditionalProcessing() {
  const techniques = [
    {
      icon: Flame,
      title: 'Casting',
      description: 'Pouring molten material into molds to create complex shapes. Ideal for intricate geometries and large production volumes.',
      link: '/casting',
    },
    {
      icon: Drill,
      title: 'Lathe',
      description: 'Rotating workpiece machining process for creating precise cylindrical components such as shafts, rods, and bolts.',
      link: '/lathe',
    },
    {
      icon: Settings,
      title: 'Milling Machine',
      description: 'Rotating cutting tool removes material to create flat surfaces, slots, gears, and complex shapes with precision.',
      link: '/milling-machine',
    },
  ];

  return (
    <section id="traditional-processing" className="relative py-24 bg-slate-800">
      <div className="absolute inset-0 bg-circuit-pattern opacity-5"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl mb-6">
            <Hammer size={32} className="text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Traditional Processing</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-400 to-red-500 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
            <p className="text-lg text-slate-300 leading-relaxed">
              Traditional processing refers to manufacturing methods that shape or remove material using manual or machine tools. These time-tested techniques remain fundamental to modern manufacturing, combining proven methodologies with contemporary precision and efficiency.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {techniques.map((technique, index) => (
            <Link
              key={index}
              to={technique.link}
              className="group block bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 md:p-8 hover:border-orange-500/50 transition-all duration-300 hover:transform hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500/20 to-red-600/20 rounded-lg flex items-center justify-center group-hover:from-orange-500/30 group-hover:to-red-600/30 transition-all">
                  <technique.icon size={24} className="text-orange-400" />
                </div>
                <ArrowRight
                  size={20}
                  className="text-slate-600 group-hover:text-orange-400 transition-colors transform group-hover:translate-x-1"
                />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">{technique.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{technique.description}</p>
            </Link>
          ))}
        </div>

        <div className="mt-16 bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl font-bold text-white mb-6">Key Advantages</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <h4 className="text-orange-400 font-semibold">Proven Reliability</h4>
              <p className="text-slate-400 text-sm">Established techniques with predictable outcomes and quality assurance methods refined over decades.</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-orange-400 font-semibold">Cost Effectiveness</h4>
              <p className="text-slate-400 text-sm">Lower tooling costs and flexible production scales suitable for both small and large batch manufacturing.</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-orange-400 font-semibold">Material Versatility</h4>
              <p className="text-slate-400 text-sm">Compatible with diverse materials including metals, polymers, and composites with minimal limitations.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
