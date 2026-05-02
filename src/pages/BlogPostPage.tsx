import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';
import ReactMarkdown from 'react-markdown';
import { ArrowLeft, Clock, Share2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function BlogPostPage() {
  const { id } = useParams();
  const post = BLOG_POSTS.find(p => p.id === id);

  if (!post) return <div className="text-center py-20">Post not found.</div>;

  return (
    <div className="bg-background min-h-screen">
      <div className="bg-white border-b border-gray-100 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <Link to="/blog" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary mb-8 text-sm font-bold uppercase tracking-widest">
            <ArrowLeft size={16} /> Back to Journal
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-4 mb-6 text-xs font-bold text-primary uppercase tracking-widest">
              <span>{post.category}</span>
              <span className="w-1 h-1 bg-gray-300 rounded-full" />
              <span className="flex items-center gap-1 text-gray-400"><Clock size={14} /> {post.readTime}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">{post.title}</h1>
            <div className="flex items-center justify-between border-t border-gray-50 pt-8 mt-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100" alt="Author" />
                </div>
                <div>
                  <div className="text-sm font-bold">Elena Rodriguez</div>
                  <div className="text-xs text-gray-400">Lead SEO Strategist</div>
                </div>
              </div>
              <button className="flex items-center gap-2 p-2 px-4 rounded-full border border-gray-100 hover:bg-gray-50 transition-colors text-xs font-bold">
                 <Share2 size={14} /> Share
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-20">
        <div className="rounded-[40px] overflow-hidden mb-16 shadow-2xl">
          <img src={post.image} alt={post.title} className="w-full h-auto" />
        </div>
        
        <article className="prose lg:prose-lg mx-auto max-w-3xl prose-indigo">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </article>

        {/* Sidebar Mini Ad */}
        <div className="max-w-3xl mx-auto mt-20 pt-20 border-t border-gray-100">
           <div className="bg-primary shadow-xl rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h4 className="text-2xl font-bold mb-2">Want to generate content like this?</h4>
                <p className="text-primary-foreground/70 text-sm">Scale your production with AI Content Editor Pro today.</p>
              </div>
              <Link to="/editor" className="btn-secondary whitespace-nowrap px-8 py-3 rounded-xl shadow-lg border-2 border-white/10 hover:border-white/30 transition-all">
                Try Editor for Free
              </Link>
           </div>
        </div>
      </div>
    </div>
  );
}
