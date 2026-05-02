import { motion } from 'motion/react';
import { Mail, MessageSquare, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="bg-background pt-20 pb-32">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-20">
        
        {/* Contact Info */}
        <div className="lg:col-span-5 space-y-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="inline-block px-4 py-1 bg-primary/10 text-primary font-bold text-[10px] uppercase tracking-widest rounded-full mb-6">Contact Us</span>
            <h1 className="text-5xl font-extrabold mb-6 leading-tight">Let's elevate your <span className="text-primary">content strategy</span>.</h1>
            <p className="text-gray-500 text-lg leading-relaxed max-w-md">
              Have questions about our AI capabilities or enterprise pricing? Our team of US-based content specialists is ready to help you optimize your workflow.
            </p>
          </motion.div>

          <div className="space-y-6">
            {[
              { icon: Mail, label: "Business Email", value: "hello@aicontentpro.ai" },
              { icon: MessageSquare, label: "Technical Support", value: "support@aicontentpro.ai" },
              { icon: MapPin, label: "US Headquarters", value: "San Francisco, CA" }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm border border-gray-50 group-hover:bg-primary group-hover:text-white transition-all">
                  <item.icon size={20} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{item.label}</div>
                  <div className="font-bold text-gray-800">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="pt-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white grayscale opacity-50">
            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600" alt="Office" className="w-full h-auto" />
          </div>
        </div>

        {/* Form Area */}
        <div className="lg:col-span-7">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-[40px] p-10 md:p-16 editor-canvas-shadow border border-gray-50"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Full Name</label>
                  <input type="text" placeholder="John Doe" className="input-field" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Email Address</label>
                  <input type="email" placeholder="john@company.com" className="input-field" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Inquiry Type</label>
                <select className="input-field">
                  <option>General Inquiry</option>
                  <option>Enterprise Licensing</option>
                  <option>API Partnerships</option>
                  <option>Press & Media</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Message</label>
                <textarea placeholder="How can our AI help you today?" className="input-field h-40 resize-none" />
              </div>

              <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-6">
                <p className="text-xs text-gray-400 leading-relaxed max-w-[240px]">By submitting, you agree to our privacy policy and terms of service.</p>
                <button type="submit" className="btn-primary flex items-center gap-2 group w-full md:w-auto text-center justify-center">
                  Send Message 
                  <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            </form>
            
            <div className="mt-16 pt-10 border-t border-gray-50 grid grid-cols-3 gap-4 text-center">
               <div>
                  <div className="text-3xl font-extrabold text-primary mb-1">99%</div>
                  <div className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">Satisfaction</div>
               </div>
               <div>
                  <div className="text-3xl font-extrabold text-primary mb-1">&lt; 2h</div>
                  <div className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">Response Time</div>
               </div>
               <div>
                  <div className="text-3xl font-extrabold text-primary mb-1">24/7</div>
                  <div className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">AI Support</div>
               </div>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
