import { motion } from 'motion/react';
import { Shield, Gavel, Lock, Info } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="bg-background pt-20 pb-32">
      <div className="max-w-4xl mx-auto px-4">
        <section className="mb-20">
          <span className="text-primary font-bold text-[10px] uppercase tracking-widest mb-4 block">Last Updated: October 24, 2024</span>
          <h1 className="text-5xl font-extrabold mb-8">Privacy Policy</h1>
          <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
            At AI Content Pro, we are committed to protecting your personal data and your privacy. This policy explains how we handle your information and your rights regarding GDPR, CCPA, and global privacy standards.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
           <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <Shield className="text-primary w-10 h-10 mb-6" />
              <h3 className="text-xl font-bold mb-4">Privacy Commitment</h3>
              <p className="text-sm text-gray-500 leading-relaxed">We never sell your personal data. Our AI models are trained to prioritize user data isolation, ensuring your creative inputs remain yours alone.</p>
           </div>
           <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <Gavel className="text-primary w-10 h-10 mb-6" />
              <h3 className="text-xl font-bold mb-4">Compliance</h3>
              <p className="text-sm text-gray-500 leading-relaxed">Fully compliant with GDPR and CCPA regulations. You have the right to access, rectify, or delete your data at any time.</p>
           </div>
        </div>

        <article className="prose prose-indigo max-w-none">
          <h2>1. Data We Collect</h2>
          <p>To provide our high-performance AI writing environment, we collect several types of information. This includes Personal Identifiers (name, email address), Usage Data (how you interact with our editor), and Content Input (the text prompts you provide to our AI).</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
            <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
              <h4 className="font-bold mb-2">Direct Information</h4>
              <p className="text-xs text-gray-500">Account registration details, payment information (via Stripe), and support communications.</p>
            </div>
            <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
              <h4 className="font-bold mb-2">Automated Collection</h4>
              <p className="text-xs text-gray-500">IP addresses, browser types, device information, and interaction logs within the workspace.</p>
            </div>
          </div>

          <h2>2. AI Training & Content Processing</h2>
          <p>A core part of AI Content Pro is our "Intelligence" backbone. Your inputs are used to generate content in real-time. By default, content generated through our professional tier is <strong>not</strong> used to train our base foundation models.</p>
          <p>We maintain a strict boundary between "Input" (AI prompts) and "Output" (Generated Content). Both are encrypted at rest and in transit using industry-standard TLS protocols.</p>

          <div className="my-16 overflow-hidden rounded-[32px] shadow-2xl">
            <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000" alt="Security" className="w-full h-auto" />
          </div>

          <h2>3. Cookies and Preference Tracking</h2>
          <p>We use cookies to maintain your session and preferences. These technical requirements ensure that your Workspace settings and high-whitespace preferences remain consistent across different browsing sessions.</p>
          <ul>
            <li><strong>Essential Cookies:</strong> Required for login and security.</li>
            <li><strong>Analytics Cookies:</strong> Helping us understand how users interact with the Editor canvas.</li>
            <li><strong>Preference Cookies:</strong> Remembering your custom UI theme and font scale settings.</li>
          </ul>

          <div className="bg-indigo-900 rounded-3xl p-8 text-white text-center italic mt-20">
            "User data isolation is our engineering priority. We build tools that empower creators, not exploit their information."
          </div>
        </article>
      </div>
    </div>
  );
}
