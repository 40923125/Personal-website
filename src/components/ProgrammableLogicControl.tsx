import { Cpu, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProgrammableLogicControl() {
  return (
    <section className="relative min-h-screen py-24 bg-slate-900">
      <div className="absolute inset-0 bg-blueprint-pattern opacity-5"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/automatic-control"
          className="inline-flex items-center space-x-2 text-slate-400 hover:text-cyan-400 transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          <span>Back to Automatic Control</span>
        </Link>

        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl mb-6">
            <Cpu size={32} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Programmable Logic Control (PLC)</h1>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-500 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12 mb-12">
            <p className="text-lg text-slate-300 leading-relaxed">
              Programmable Logic Control (PLC) is a control system used to automate machines and industrial processes. By writing logic programs, PLCs can monitor inputs, control outputs, and ensure stable and reliable operation. They are widely used in manufacturing, robotics, and automated equipment for efficient system control.
            </p>
          </div>

          <div className="space-y-8">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl font-bold text-white mb-6">Stacked Structure Control</h2>
              <div className="bg-slate-900/50 rounded-lg p-6 mb-6 overflow-hidden">
                <img
                  src="/images/img20.png"
                  alt="Stacked Structure Control"
                  className="w-full h-auto rounded-lg"
                />
              </div>
              <p className="text-slate-300 leading-relaxed">
                Stacked structure control refers to the hierarchical arrangement of control systems where different levels of PLC logic operate in coordination to manage complex manufacturing processes efficiently.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl font-bold text-white mb-6">Entity Diagram</h2>
              <div className="bg-slate-900/50 rounded-lg p-6 mb-6 overflow-hidden">
                <img
                  src="/images/img21.png"
                  alt="Entity Diagram"
                  className="w-full h-auto rounded-lg"
                />
              </div>
              <p className="text-slate-300 leading-relaxed">
                Entity diagrams illustrate the relationship between different components in the control system, showing how inputs, processors, and outputs interact to create an integrated automation solution.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl font-bold text-white mb-6">Key Features</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Real-time Monitoring</h4>
                    <p className="text-slate-400 text-sm">Continuous observation of input sensors and system parameters to ensure optimal operation.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Precise Output Control</h4>
                    <p className="text-slate-400 text-sm">Direct management of actuators, motors, and other output devices with millisecond precision.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Error Detection</h4>
                    <p className="text-slate-400 text-sm">Automatic identification and response to system faults and anomalies to prevent downtime.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Scalability</h4>
                    <p className="text-slate-400 text-sm">Easy expansion and modification to accommodate growing production needs and process changes.</p>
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
