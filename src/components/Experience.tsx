import { GraduationCap, Calendar, MapPin } from 'lucide-react';

export default function Experience() {
  const education = [
    {
      degree: 'Master in Solid Mechanics and Design',
      institution: 'Department of Mechanical Engineering',
      school: 'National Taiwan University of Science and Technology',
      period: 'September 2024 – Present',
      location: 'Taiwan',
      status: 'current',
    },
    {
      degree: 'Bachelor of Science in Mechanical Design Engineering',
      institution: 'National Formosa University',
      period: 'September 2020 – June 2024',
      location: 'Taiwan',
      status: 'completed',
    },
  ];

  return (
    <section id="experience" className="relative py-24 bg-slate-900">
      <div className="absolute inset-0 bg-blueprint-pattern opacity-5"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl mb-6">
            <GraduationCap size={32} className="text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Education</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-500 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-cyan-500 hidden md:block"></div>

            {education.map((edu, index) => (
              <div key={index} className="relative mb-12 last:mb-0">
                <div className="flex items-start">
                  <div className="hidden md:flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl mr-8 flex-shrink-0 relative z-10">
                    <GraduationCap size={28} className="text-white" />
                  </div>

                  <div className="flex-grow bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 md:p-8 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:-translate-y-1">
                    {edu.status === 'current' && (
                      <div className="inline-flex items-center space-x-2 bg-cyan-500/20 text-cyan-400 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                        <span>CURRENT</span>
                      </div>
                    )}

                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{edu.degree}</h3>

                    {edu.institution && (
                      <p className="text-lg text-cyan-400 mb-1">{edu.institution}</p>
                    )}

                    <p className="text-lg text-slate-300 mb-4">{edu.school}</p>

                    <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                      <div className="flex items-center space-x-2">
                        <Calendar size={16} className="text-blue-400" />
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin size={16} className="text-blue-400" />
                        <span>{edu.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
