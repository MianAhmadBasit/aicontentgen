import { motion } from 'motion/react';
import { BLOG_POSTS } from '../constants';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight, Sparkles } from 'lucide-react';

export default function BlogPage() {
  return (
    <div className="bg-background pt-16 pb-32">
      <div className="max-w-7xl mx-auto px-4">
        <header className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
            Resource Center
          </span>
          <h1 className="text-5xl font-extrabold mb-6">The Future of Content</h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Expert strategies to help you write high-converting copy faster and rank higher on search engines.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, i) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden border border-gray-100 editor-canvas-shadow group"
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest px-2 py-1 bg-primary/5 rounded">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                    <Clock size={12} /> {post.readTime}
                  </div>
                </div>
                <h2 className="text-xl font-bold mb-4 line-clamp-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                <p className="text-gray-500 text-sm mb-8 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
                <Link 
                  to={`/blog/${post.id}`}
                  className="flex items-center gap-2 text-primary font-bold text-sm"
                >
                  Read Article <ArrowRight size={16} />
                </Link>
              </div>
            </motion.article>
          ))}
          
          {/* Newsletter Card */}
          <div className="bg-primary rounded-3xl p-8 text-white flex flex-col justify-center text-center relative overflow-hidden">
             <div className="relative z-10">
                <Sparkles className="w-12 h-12 mx-auto mb-6 opacity-30" />
                <h3 className="text-2xl font-bold mb-4">Master Your Content Strategy</h3>
                <p className="text-primary-foreground/70 text-sm mb-8 leading-relaxed px-4">Get the latest AI prompts and SEO hacks delivered to your inbox every Tuesday.</p>
                <div className="space-y-4">
                   <input 
                    type="email" 
                    placeholder="name@company.com" 
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm outline-none focus:bg-white/20 transition-all placeholder:text-white/40"
                   />
                   <button className="w-full py-3 bg-secondary text-on-secondary-container rounded-xl font-bold text-sm shadow-xl">
                      Subscribe Now
                   </button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
