import { BookOpen, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CapsuleProject() {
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
            <BookOpen size={32} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Capstone Project</h1>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-500 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Topic: Chainless Bicycle Design</h2>
            <p className="text-lg text-slate-300 leading-relaxed">
              A chainless bicycle is designed to address the wear and maintenance issues of traditional chain-drive systems. Although chains offer high efficiency and gear shifting, their angled operation in derailleur systems accelerates wear, often requiring replacement every 3,000–10,000 km. To overcome these limitations, we propose an alternative pedal-driven mechanism that directly drives the rear wheel through a linkage and bearing system, reducing wear points and simplifying overall maintenance.
            </p>
          </div>

          <div className="space-y-8">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl font-bold text-white mb-6">Overall Structure of Bicycle</h2>
              <div className="bg-slate-900/50 rounded-lg p-6 overflow-hidden mb-6">
                <img
                  src="/images/img22.png"
                  alt="Overall Bicycle Structure"
                  className="w-full h-auto rounded-lg"
                />
              </div>
              <p className="text-slate-300 leading-relaxed">
                The overall structure integrates a mechanical linkage system that replaces the traditional chain and sprocket setup. The pedals are connected through a series of levers and linkages that translate rotational motion into controlled wheel drive.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl font-bold text-white mb-6">Rear Wheel Structure</h2>
              <div className="bg-slate-900/50 rounded-lg p-6 overflow-hidden mb-6">
                <img
                  src="/images/img23.png"
                  alt="Rear Wheel Structure"
                  className="w-full h-auto rounded-lg"
                />
              </div>
              <p className="text-slate-300 leading-relaxed">
                Our drivetrain adopts a mechanical linkage design in which the pedals move in a vertical reciprocating motion to drive the rear wheel. By maintaining a fixed phase difference between the two pedals, the system ensures smooth operation and allows the bicycle to overcome dead points using rotational inertia.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl font-bold text-white mb-6">Rear Wheel Cross Section</h2>
              <div className="bg-slate-900/50 rounded-lg p-6 overflow-hidden mb-6">
                <img
                  src="/images/img24.png"
                  alt="Rear Wheel Cross Section"
                  className="w-full h-auto rounded-lg"
                />
              </div>
              <p className="text-slate-300 leading-relaxed mb-6">
                The rear wheel axle is designed as a two-part structure secured by a long bolt. To address potential support limitations, three ball bearings are incorporated to enhance load capacity and maintain rotational stability. A ratchet mechanism is integrated inside the wheel to prevent reverse pedal motion from driving the wheel unintentionally. Additionally, an embossed surface is added to the side cover of the rear wheel to facilitate easier assembly and disassembly.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl font-bold text-white mb-6">Entity Diagram</h2>
              <div className="bg-slate-900/50 rounded-lg p-6 overflow-hidden mb-6">
                <img
                  src="/images/img25.png"
                  alt="Entity Diagram"
                  className="w-full h-auto rounded-lg"
                />
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl font-bold text-white mb-6">Design Advantages</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Reduced Maintenance</h4>
                    <p className="text-slate-400 text-sm">Eliminates chain wear and frequent replacement needs, lowering long-term ownership costs.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Cleaner Operation</h4>
                    <p className="text-slate-400 text-sm">No chain means no oil stains or dirt accumulation on clothing and hands.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Simplified Design</h4>
                    <p className="text-slate-400 text-sm">Direct linkage mechanism reduces complexity and potential failure points.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Enhanced Reliability</h4>
                    <p className="text-slate-400 text-sm">Mechanical linkage with multiple bearings ensures stable and predictable performance.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
