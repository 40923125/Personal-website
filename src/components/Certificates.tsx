import { Award } from 'lucide-react';
import { useState } from 'react';

export default function Certificates() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const certificates = [
    {
      id: 1,
      title: 'Computer-Aided Solid Modeling Design',
      level: 'Level 3',
      image: '/images/img1.jpg',
    },
    {
      id: 2,
      title: 'Computer-Aided Mechanical Design',
      level: 'Level 3',
      image: '/images/img2.jpg',
    },
    {
      id: 3,
      title: 'Computer-Aided Mechanical Design',
      level: 'Level 2',
      image: '/images/img301.png',
    },
  ];

  return (
    <section id="certificates" className="relative py-24 bg-slate-900">
      <div className="absolute inset-0 bg-blueprint-pattern opacity-5"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl mb-6">
            <Award size={32} className="text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Certificates</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="group cursor-pointer"
              onClick={() => setSelectedImage(cert.id)}
            >
              <div className="relative overflow-hidden rounded-xl border border-slate-700 bg-slate-800/50 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300 aspect-video">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <h3 className="text-white font-semibold text-sm mb-1">{cert.title}</h3>
                  <p className="text-cyan-400 text-xs">{cert.level}</p>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="font-semibold text-white text-sm">{cert.title}</h3>
                <p className="text-cyan-400 text-xs mt-1">{cert.level}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full max-h-[90vh]">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-slate-900/80 hover:bg-slate-800 text-white rounded-full p-2 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <img
              src={certificates[selectedImage - 1]?.image}
              alt="Certificate"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </section>
  );
}
