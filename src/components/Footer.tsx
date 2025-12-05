import { Settings } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-slate-950 border-t border-slate-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <Settings size={20} className="text-cyan-400" />
            <span className="text-slate-400 text-sm">
              Built with precision and attention to detail
            </span>
          </div>

          <div className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Jian-Hua Lin. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
