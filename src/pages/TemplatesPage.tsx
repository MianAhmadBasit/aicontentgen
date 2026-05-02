
import { motion } from 'motion/react';
import { 
  Edit3, 
  Share2, 
  Mail, 
  ShoppingBag, 
  ArrowRight,
  Search,
  Filter
} from 'lucide-react';
import { TEMPLATES } from '../constants';
import { Link } from 'react-router-dom';

const iconMap: Record<string, any> = {
  Edit3,
  Share2,
  Mail,
  ShoppingBag
};

export default function TemplatesPage() {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-5xl font-black mb-4"
            >
              Content <span className="text-secondary italic">Templates</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-500"
            >
              Start from a proven framework and let AI do the heavy lifting.
            </motion.p>
          </div>

          <div className="flex gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search templates..." 
                className="pl-12 pr-6 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 w-full md:w-64"
              />
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-gray-50 border border-gray-100 rounded-2xl font-medium text-gray-600">
              <Filter className="w-4 h-4" /> Filter
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEMPLATES.map((template, index) => {
            const Icon = iconMap[template.icon] || Edit3;
            return (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group p-8 rounded-[32px] border border-gray-100 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all cursor-pointer bg-white"
              >
                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">{template.name}</h3>
                <p className="text-gray-500 mb-8 line-clamp-2">
                  {template.description}
                </p>
                <Link 
                  to={`/editor?template=${template.id}`}
                  className="flex items-center gap-2 text-sm font-bold text-primary group-hover:gap-4 transition-all"
                >
                  Use Template <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-20 p-12 bg-gray-900 rounded-[48px] text-white overflow-hidden relative">
          <div className="relative z-10">
            <h2 className="text-3xl font-black mb-4">Have a custom request?</h2>
            <p className="text-gray-400 mb-8 max-w-xl text-lg">
              Our enterprise team can build custom AI workflows tailored specifically to your brand guidelines and proprietary data.
            </p>
            <Link to="/contact" className="btn-primary inline-flex">
              Contact Enterprise
            </Link>
          </div>
          
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/20 to-transparent pointer-events-none" />
          <div className="absolute top-1/2 right-12 -translate-y-1/2 w-64 h-64 border border-white/10 rounded-full animate-ping opacity-20" />
        </div>
      </div>
    </div>
  );
}
