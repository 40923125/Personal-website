import { Cpu, ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AutomaticControl() {
  const controls = [
    {
      title: 'Programmable Logic Control (PLC)',
      description: 'Industrial control systems for automating machines and processes with sophisticated logic programming.',
      link: '/programmable-logic-control',
    },
    {
      title: 'Programming',
      description: 'Software development and control logic implementation for automation systems.',
      link: '/programming',
    },
  ];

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
            <Cpu size={32} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Automatic Control</h1>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-500 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
            <p className="text-lg text-slate-300 leading-relaxed">
              Automatic Control systems are designed to manage industrial processes with precision and reliability. By combining programmable logic controllers, software programming, and intelligent automation strategies, these systems optimize production efficiency and ensure consistent quality in manufacturing operations.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {controls.map((control, index) => (
            <Link
              key={index}
              to={control.link}
              className="group block bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 md:p-8 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-lg flex items-center justify-center group-hover:from-cyan-500/30 group-hover:to-blue-600/30 transition-all">
                  <Cpu size={24} className="text-cyan-400" />
                </div>
                <ArrowRight
                  size={20}
                  className="text-slate-600 group-hover:text-cyan-400 transition-colors transform group-hover:translate-x-1"
                />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">{control.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{control.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
