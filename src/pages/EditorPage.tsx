import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
import { 
  Sparkles, 
  RotateCcw, 
  TrendingUp, 
  AlignLeft, 
  PlusCircle, 
  Copy, 
  Download,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
  Info,
  History,
  Trash2,
  Trash
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { TEMPLATES } from '../constants';

export default function EditorPage() {
  const [searchParams] = useSearchParams();
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [contentType, setContentType] = useState('Blog Post');
  const [tone, setTone] = useState('Professional');
  const [stats, setStats] = useState<any>(null);
  const [history, setHistory] = useState<{id: string, title: string, content: string}[]>([]);
  const [customPrompt, setCustomPrompt] = useState('');

  useEffect(() => {
    const templateId = searchParams.get('template');
    if (templateId) {
      const template = TEMPLATES.find(t => t.id === templateId);
      if (template) {
        setContentType(template.name);
        setInput(template.prompt);
      }
    }
  }, [searchParams]);

  const handleAction = async (action: string) => {
    const promptToUse = action === 'Improve with Custom Prompt' ? customPrompt : action;
    if (!input && !promptToUse) return;

    setLoading(true);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          content: input, 
          type: contentType, 
          tone, 
          action: promptToUse 
        })
      });
      const data = await res.json();
      if (data.success) {
        setOutput(data.data);
        // Add to history
        const newHistoryItem = {
          id: Date.now().toString(),
          title: `Generated ${contentType} - ${new Date().toLocaleTimeString()}`,
          content: data.data
        };
        setHistory(prev => [newHistoryItem, ...prev].slice(0, 5));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const analyze = async () => {
      if (input.length < 20) return;
      try {
        const res = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ content: input })
        });
        const data = await res.json();
        if (data.success) {
          setStats(data.stats);
        }
      } catch (err) {}
    };
    
    const timer = setTimeout(analyze, 1000);
    return () => clearTimeout(timer);
  }, [input]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    // Use a toast or simple notification instead of alert for better UX
  };

  const removeFromHistory = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="bg-background min-h-screen pt-8 pb-20">
      <div className="max-w-[1400px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Main Editor Area */}
        <div className="lg:col-span-8 space-y-8">
          <header className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Write with AI</h1>
            <p className="text-gray-500">Transform your ideas into publication-ready content.</p>
          </header>

          {/* Ad Slot */}
          <div className="w-full h-24 bg-white border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center relative overflow-hidden group">
             <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors" />
             <span className="text-xs font-bold text-gray-400 uppercase tracking-widest relative z-10 flex items-center gap-2">
               <Info className="w-4 h-4" /> Premium Ad Slot
             </span>
          </div>

          <div className="bg-white rounded-2xl p-6 editor-canvas-shadow border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <AlignLeft className="text-primary w-5 h-5" />
                <span className="font-bold">Original Content</span>
              </div>
              <div className="flex gap-2">
                <button className="p-2 text-gray-400 hover:text-primary transition-colors"><RotateCcw size={18} /></button>
              </div>
            </div>
            
            <div className="relative">
              <textarea 
                className="w-full h-80 bg-gray-50/50 border border-gray-100 rounded-xl p-6 outline-none focus:ring-2 focus:ring-primary/10 transition-all resize-none leading-relaxed text-lg"
                placeholder="Paste your content or start typing here..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              
              {/* Floating Prompt Bar */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[95%] glass rounded-full px-6 py-3 flex items-center gap-4 border border-white/50 shadow-lg">
                <Sparkles className="text-primary w-5 h-5 flex-shrink-0" />
                <input 
                  type="text" 
                  placeholder="Ask AI to expand, refine, or rewrite..." 
                  className="w-full bg-transparent border-none outline-none text-sm font-medium"
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAction('Improve with Custom Prompt')}
                />
                <button 
                  onClick={() => handleAction('Improve with Custom Prompt')}
                  disabled={loading || !customPrompt}
                  className="btn-primary py-1.5 px-6 text-xs whitespace-nowrap disabled:opacity-50"
                >
                  Apply AI
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
              {[
                { label: 'Rewrite', icon: RotateCcw, action: 'Rewrite' },
                { label: 'Optimize SEO', icon: TrendingUp, action: 'Optimize for SEO keywords' },
                { label: 'Summarize', icon: AlignLeft, action: 'Summarize briefly' },
                { label: 'Expand', icon: PlusCircle, action: 'Expand with more detail' }
              ].map((btn) => (
                <button 
                  key={btn.label}
                  onClick={() => handleAction(btn.action)}
                  disabled={loading}
                  className="flex flex-col items-center gap-2 p-4 bg-gray-50 hover:bg-primary/5 border border-transparent hover:border-primary/10 rounded-xl transition-all group"
                >
                  <btn.icon className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 group-hover:text-primary">{btn.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* AI Result Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 px-2">
              <Sparkles className="text-secondary w-5 h-5" />
              <h3 className="font-bold">AI Generated Content</h3>
            </div>
            
            <div className="bg-white rounded-2xl border-2 border-primary/5 p-8 relative min-h-[200px] editor-canvas-shadow">
              {loading ? (
                <div className="absolute inset-0 flex items-center justify-center bg-white/80 z-10">
                   <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
              ) : null}
              
              {!output && !loading && (
                <div className="text-gray-400 text-center py-12 italic">
                  Select an action above to see AI output here...
                </div>
              )}

              {output && (
                <>
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button onClick={copyToClipboard} className="p-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"><Copy size={16} /></button>
                    <button className="p-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"><Download size={16} /></button>
                  </div>
                  <div className="prose prose-sm max-w-none">
                    <ReactMarkdown>{output}</ReactMarkdown>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Controls */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h3 className="font-bold mb-4 flex items-center gap-2"><PlusCircle size={18} /> Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase mb-2 block tracking-widest">Content Type</label>
                <select 
                  className="input-field py-2 text-sm"
                  value={contentType}
                  onChange={(e) => setContentType(e.target.value)}
                >
                  <option>Blog Post</option>
                  <option>Ad Copy</option>
                  <option>Email Draft</option>
                  <option>SEO Article</option>
                  <option>Social Media Post</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase mb-2 block tracking-widest">Tone of Voice</label>
                <select 
                  className="input-field py-2 text-sm"
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                >
                  <option>Professional</option>
                  <option>Casual</option>
                  <option>Persuasive</option>
                  <option>Witty</option>
                  <option>Friendly</option>
                </select>
              </div>
            </div>
          </div>

          {/* SEO Analyzer */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm relative overflow-hidden">
             <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold">SEO Analyzer</h3>
                <div className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full font-bold text-xs">
                  Score: {stats ? 70 + Math.min(30, stats.readability / 2) : '—'}
                </div>
             </div>

             <div className="space-y-6">
                <div>
                   <div className="flex justify-between text-xs mb-2">
                      <span className="text-gray-500 font-medium">Readability</span>
                      <span className="text-primary font-bold">{stats ? (stats.readability > 60 ? 'Excellent' : 'Fair') : '—'}</span>
                   </div>
                   <div className="h-1.5 bg-gray-100 rounded-full">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: stats ? `${stats.readability}%` : '0%' }}
                        className="h-full bg-primary rounded-full"
                      />
                   </div>
                </div>

                <div className="pt-4 border-t border-gray-50">
                   <span className="text-[10px] font-bold text-gray-400 uppercase mb-4 block tracking-widest">Top Keywords</span>
                   {stats?.keywords?.map((k: any, i: number) => (
                     <div key={i} className="flex items-center justify-between text-sm mb-2 p-2 bg-gray-50 rounded-lg">
                        <span className="font-medium">{k.word}</span>
                        <span className="text-xs font-bold text-primary">{k.count}x</span>
                     </div>
                   ))}
                   {!stats && <p className="text-xs text-gray-400 italic">Type more to analyze keywords...</p>}
                </div>

                <div className="pt-4 border-t border-gray-50">
                  <span className="text-[10px] font-bold text-gray-400 uppercase mb-3 block tracking-widest">Suggestions</span>
                  <ul className="space-y-2 text-xs">
                    <li className="flex items-start gap-2 text-red-500 font-medium bg-red-50 p-2 rounded-lg">
                      <AlertCircle size={14} className="mt-0.5" /> Use more primary keywords.
                    </li>
                    <li className="flex items-start gap-2 text-amber-600 font-medium bg-amber-50 p-2 rounded-lg">
                      <AlertTriangle size={14} className="mt-0.5" /> Sentence 3 is too long.
                    </li>
                    <li className="flex items-start gap-2 text-secondary font-medium bg-secondary/10 p-2 rounded-lg">
                      <CheckCircle2 size={14} className="mt-0.5" /> Title length is optimal.
                    </li>
                  </ul>
                </div>
             </div>
          </div>

          {/* History Section */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h3 className="font-bold mb-4 flex items-center gap-2"><History size={18} /> Recent Generations</h3>
            <div className="space-y-3">
              <AnimatePresence>
                {history.length > 0 ? (
                  history.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="group p-3 bg-gray-50 hover:bg-primary/5 rounded-xl border border-transparent hover:border-primary/10 transition-all cursor-pointer relative"
                      onClick={() => setOutput(item.content)}
                    >
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-xs font-bold line-clamp-1 group-hover:text-primary transition-colors">
                          {item.title}
                        </span>
                        <button 
                          onClick={(e) => { e.stopPropagation(); removeFromHistory(item.id); }}
                          className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 transition-all"
                        >
                          <Trash size={12} />
                        </button>
                      </div>
                      <p className="text-[10px] text-gray-400 mt-1 line-clamp-1">{item.content.substring(0, 50)}...</p>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-6">
                    <p className="text-xs text-gray-400 italic">No recent history yet.</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
          
          {/* Ad Slot Sidebar */}
          <div className="bg-indigo-900 rounded-2xl p-8 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
            <div className="relative z-10">
              <span className="text-[10px] font-bold text-secondary-container mb-2 block tracking-widest opacity-80 underline italic">PRO UPGRADE</span>
              <h4 className="text-xl font-bold mb-4">Competitor Insight Engine</h4>
              <p className="text-xs text-indigo-200 mb-6 leading-relaxed">Instantly analyze your competitors current rankings and adjust your SEO strategy on the fly.</p>
              <button className="w-full py-3 bg-secondary text-on-secondary-container rounded-xl font-bold text-sm shadow-xl hover:brightness-110 active:scale-95 transition-all">
                Try Free Trial
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
