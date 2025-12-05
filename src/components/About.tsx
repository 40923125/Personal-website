import { User, Target, Users, MessageSquare } from 'lucide-react';

export default function About() {
  const qualities = [
    {
      icon: Target,
      title: 'Precision & Responsibility',
      description: 'Committed to delivering accurate and reliable engineering solutions with meticulous attention to detail',
    },
    {
      icon: MessageSquare,
      title: 'Clear Communication',
      description: 'Translating complex technical concepts into understandable insights for effective collaboration',
    },
    {
      icon: Users,
      title: 'Strong Teamwork',
      description: 'Calm personality with excellent collaborative skills, contributing to cohesive team dynamics',
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-slate-800">
      <div className="absolute inset-0 bg-circuit-pattern opacity-5"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl mb-6">
            <User size={32} className="text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12 mb-12">
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              I am <span className="text-white font-semibold">Jian-Hua Lin</span>, an engineer who values precision, responsibility, and clear communication.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              With a calm personality and strong teamwork skills, I approach challenges logically and deliver reliable solutions.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              I provide support in <span className="text-cyan-400 font-medium">mechanical problem-solving</span>, <span className="text-cyan-400 font-medium">clear technical communication</span>, and helping teams turn ideas into practical, well-designed outcomes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {qualities.map((quality, index) => (
              <div
                key={index}
                className="group bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:from-cyan-500/30 group-hover:to-blue-600/30 transition-all">
                  <quality.icon size={24} className="text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{quality.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{quality.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
