import { motion } from 'motion/react';
import { 
  Zap, 
  Target, 
  BarChart3, 
  ArrowRight, 
  Sparkles, 
  History, 
  Users, 
  CheckCircle2 
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
              Empowering 10,000+ Writers Worldwide
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-on-background mb-6 leading-tight">
              Write High-Converting <span className="text-primary">SEO Content</span> in Seconds
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Stop staring at a blank page. Generate blog posts, ads, and sales copy that ranks on Google and converts like magic. Built for the modern US marketer.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/editor" className="btn-primary text-lg w-full sm:w-auto">
                Start Writing for Free
              </Link>
              <button className="px-8 py-3 bg-white border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-all w-full sm:w-auto">
                View Demo
              </button>
            </div>

            {/* Editor Mockup */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-20 relative"
            >
              <div className="glass rounded-[32px] p-4 p-b-0 overflow-hidden shadow-2xl border border-gray-100 bg-white/50">
                <div className="bg-white rounded-2xl overflow-hidden shadow-inner border border-gray-100">
                  <img 
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" 
                    alt="AI Content Editor Interface"
                    className="w-full h-auto"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/20 rounded-full blur-2xl animate-pulse" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary/20 rounded-full blur-3xl animate-pulse" />
            </motion.div>
            
            <div className="mt-20 flex items-center justify-center gap-8 grayscale opacity-50">
              <span className="font-bold text-xl uppercase tracking-widest italic">FORBES</span>
              <span className="font-bold text-xl uppercase tracking-widest italic">TECHCRUNCH</span>
              <span className="font-bold text-xl uppercase tracking-widest italic">WIRED</span>
            </div>
          </motion.div>
        </div>
        
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-0 pointer-events-none opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-[100px]" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-[120px]" />
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white border-y border-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Precision Tools for Modern Content</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Everything you need to dominate search results and scale your content production without losing brand voice.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "AI Rewriter", desc: "Instantly transform clunky drafts into polished, high-converting copy with one click." },
              { icon: Target, title: "SEO Analyzer", desc: "Real-time keyword density and readability scoring aligned with US English standards." },
              { icon: Sparkles, title: "Tone Matching", desc: "Choose from professional, casual, or persuasive tones that resonate with your audience." }
            ].map((f, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 rounded-2xl bg-background border border-gray-100 hover:border-primary/20 transition-all shadow-sm"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Stats */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-around gap-12 text-center">
          <div>
            <div className="text-4xl font-extrabold mb-2">99%</div>
            <div className="text-primary-foreground/70 uppercase tracking-widest text-xs font-bold transition-all">Satisfaction Rate</div>
          </div>
          <div>
            <div className="text-4xl font-extrabold mb-2">2M+</div>
            <div className="text-primary-foreground/70 uppercase tracking-widest text-xs font-bold">Articles Generated</div>
          </div>
          <div>
            <div className="text-4xl font-extrabold mb-2">&lt; 2s</div>
            <div className="text-primary-foreground/70 uppercase tracking-widest text-xs font-bold">Generation Time</div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-white rounded-[32px] p-12 md:p-20 text-center border border-gray-100 shadow-2xl relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to write smarter?</h2>
              <p className="text-xl text-gray-500 mb-10">Join 10,000+ marketers who are already scaling their workflows with AI Content Pro.</p>
              <Link to="/editor" className="btn-primary text-xl px-12 py-4">
                Try Editor for Free
              </Link>
              <p className="mt-6 text-sm text-gray-400">No credit card required. Cancel anytime.</p>
            </div>
            
            {/* Shapes */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full -ml-32 -mb-32" />
          </div>
        </div>
      </section>
    </div>
  );
}
