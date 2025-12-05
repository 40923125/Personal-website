import { FlaskConical, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ResearchProject() {
  const researchAreas = [
    {
      title: 'Solid Mechanics Analysis',
      description: 'Study of stress, strain, and deformation in mechanical systems under various loading conditions.',
      details: [
        'Stress-strain relationships',
        'Failure criteria and prediction',
        'Material property evaluation',
        'Structural integrity assessment',
      ],
    },
    {
      title: 'Finite Element Analysis (FEA)',
      description: 'Computational modeling and simulation of complex mechanical structures and systems.',
      details: [
        'Mesh generation and optimization',
        'Thermal analysis',
        'Modal analysis',
        'Non-linear analysis',
      ],
    },
    {
      title: 'Materials Science',
      description: 'Investigation of material properties, behavior, and performance in different applications.',
      details: [
        'Microstructure analysis',
        'Mechanical testing',
        'Fatigue and fracture mechanics',
        'Advanced materials research',
      ],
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
            <FlaskConical size={32} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Research Project</h1>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-500 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
            <p className="text-lg text-slate-300 leading-relaxed">
              Research projects encompass advanced analysis in solid mechanics, finite element analysis, and materials science. These academic endeavors apply rigorous scientific methodology to solve complex engineering problems and contribute to the advancement of mechanical engineering knowledge and practice.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-1 gap-8">
          {researchAreas.map((area, index) => (
            <div key={index} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl font-bold text-white mb-3">{area.title}</h2>
              <p className="text-cyan-400 font-semibold mb-4">{area.description}</p>
              <div className="space-y-3">
                {area.details.map((detail, idx) => (
                  <div key={idx} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-slate-300 text-sm">{detail}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 max-w-4xl mx-auto bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
          <h2 className="text-2xl font-bold text-white mb-6">Research Methodology</h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="text-white font-medium mb-1">Literature Review</h4>
                <p className="text-slate-400 text-sm">Comprehensive examination of existing research and theoretical foundations in the field.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="text-white font-medium mb-1">Theoretical Analysis</h4>
                <p className="text-slate-400 text-sm">Development and application of mathematical models to understand system behavior.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="text-white font-medium mb-1">Experimental Validation</h4>
                <p className="text-slate-400 text-sm">Practical testing and measurement to verify theoretical predictions and models.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="text-white font-medium mb-1">Data Analysis</h4>
                <p className="text-slate-400 text-sm">Statistical evaluation and interpretation of experimental results and findings.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
