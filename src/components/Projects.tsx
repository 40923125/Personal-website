import { Hammer, FileText, Cpu, BookOpen, FlaskConical, ArrowRight, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Projects() {
  const projectCategories = [
    {
      icon: Hammer,
      title: 'Traditional Processing',
      description: 'Manufacturing methods including casting, machining, forging, and sheet metal work. Time-tested techniques combining proven methodologies with contemporary precision.',
      link: '/traditional-processing',
    },
    {
      icon: FileText,
      title: 'Mechanical Drawing',
      description: 'Technical drawings, blueprints, and CAD documentation with precise dimensions, tolerances, and specifications for manufacturing and assembly.',
      link: '/mechanical-drawing',
    },
    {
      icon: Cpu,
      title: 'Automatic Control',
      description: 'Industrial automation systems, PLC programming, control logic implementation, and process automation for manufacturing operations.',
      link: '/automatic-control',
    },
    {
      icon: BookOpen,
      title: 'Capstone Project',
      description: 'Comprehensive engineering projects demonstrating practical application of mechanical design principles and problem-solving skills.',
      link: '/capstone-project',
    },
    {
      icon: FlaskConical,
      title: 'Research Project',
      description: 'Solid mechanics analysis, finite element analysis, and academic research projects in mechanical engineering and materials science.',
      link: '/research-project',
    },
  ];

  return (
    <section id="projects" className="relative py-24 bg-slate-800">
      <div className="absolute inset-0 bg-circuit-pattern opacity-5"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Header --- */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl mb-6">
            <Wrench size={32} className="text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">About the Website</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-500 mx-auto"></div>
        </div>

        {/* --- Description Box --- */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
            <p className="text-lg text-slate-300 leading-relaxed">
              This website showcases my mechanical engineering projects, from 
              <span className="text-cyan-400 font-medium"> traditional processing</span> and 
              <span className="text-cyan-400 font-medium"> mechanical drawing</span> to 
              <span className="text-cyan-400 font-medium"> automatic control systems</span>. 
              You'll also find highlights from capstone and research projects.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed mt-6">
              Feel free to get in touch for collaboration or questions.
            </p>
          </div>
        </div>

        {/* --- Cards --- */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectCategories.map((category, index) => {
            const CardBody = (
              <>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-lg flex items-center justify-center group-hover:from-cyan-500/30 group-hover:to-blue-600/30 transition-all">
                    <category.icon size={24} className="text-cyan-400" />
                  </div>
                  <ArrowRight
                    size={20}
                    className="text-slate-600 group-hover:text-cyan-400 transition-colors transform group-hover:translate-x-1"
                  />
                </div>

                <h3 className="text-lg font-semibold text-white mb-3">{category.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{category.description}</p>
              </>
            );

            // --- If card has link, wrap with <Link> ---
            return category.link ? (
              <Link
                to={category.link}
                key={index}
                className="group block bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 md:p-8 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:-translate-y-1"
              >
                {CardBody}
              </Link>
            ) : (
              <div
                key={index}
                className="group bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 md:p-8 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:-translate-y-1"
              >
                {CardBody}
              </div>
            );
          })}
        </div>

        {/* --- Footer Text --- */}
        <div className="mt-16 text-center">
          <p className="text-slate-400 text-sm">
            Explore detailed project documentation, technical specifications, and case studies coming soon
          </p>
        </div>
      </div>
    </section>
  );
}
