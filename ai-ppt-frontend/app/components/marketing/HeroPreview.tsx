"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { 
  Sparkles, 
  Wand2, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft,
  Layout
} from "lucide-react";

// --- DYNAMIC TOPICS ARRAY ---
const TOPICS = [
  "Future of Mars Colonization",
  "The Rise of Quantum Computing",
  "Impact of AI in Education",
  "Sustainable Energy Solutions",
  "The Evolution of Cybersecurity"
];

interface SlideData {
  t: string;
  d: string;
  img: string;
}

const slidesData: SlideData[] = [
  { t: "Neural Learning", d: "Personalized paths for every unique mind.", img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop" },
  { t: "Infinite Scalability", d: "Architecting systems that grow with demand.", img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop" },
  { t: "Deep Intelligence", d: "Bridging the gap between data and intuition.", img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop" },
  { t: "Adaptive Visuals", d: "Cinematic clarity tailored to your narrative.", img: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=800&auto=format&fit=crop" },
  { t: "Global Connectivity", d: "Breaking barriers with real-time sync.", img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop" }
];

export default function HeroPreview() {
  const [stage, setStage] = useState(1);
  const [activeSlide, setActiveSlide] = useState(0);
  const [currentTopic, setCurrentTopic] = useState(TOPICS[0]);

  // Main Cycle Logic
  useEffect(() => {
    const cycle = setInterval(() => {
      setStage((prev) => {
        const nextStage = (prev % 3) + 1;
        // Jab stage wapas 1 par aaye, tab naya topic select karo
        if (nextStage === 1) {
          const randomIndex = Math.floor(Math.random() * TOPICS.length);
          setCurrentTopic(TOPICS[randomIndex]);
        }
        return nextStage;
      });
    }, 12000);
    return () => clearInterval(cycle);
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (stage === 3) {
      setActiveSlide(0);
      timer = setInterval(() => {
        setActiveSlide((prev) => (prev + 1) % slidesData.length);
      }, 2000);
    }
    return () => clearInterval(timer);
  }, [stage]);

  return (
    <div className="relative w-full flex items-center justify-center py-6 md:py-16 px-4 overflow-visible">
      
      <div className={`absolute inset-0 transition-all duration-1000 blur-[100px] md:blur-[150px] rounded-full opacity-30 ${
        stage === 1 ? 'bg-blue-600' : stage === 2 ? 'bg-purple-600' : 'bg-indigo-600'
      }`} />

      <motion.div
        className="relative w-full max-w-[800px] aspect-[16/10] rounded-[2.5rem] border border-white/10 bg-[#050505]/90 backdrop-blur-3xl shadow-[0_50px_100px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col"
      >
        {/* BROWSER BAR */}
        <div className="h-12 border-b border-white/5 flex items-center px-6 justify-between bg-white/[0.03] shrink-0">
          <div className="flex gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
          </div>
          <div className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase flex items-center gap-2">
            <Layout size={10} /> maker-ai.app / live_demo
          </div>
          <div className="w-10 h-5 bg-white/5 rounded-md border border-white/5" />
        </div>

        {/* CONTENT */}
        <div className="flex-1 relative flex flex-col items-center justify-center p-6">
          <AnimatePresence mode="wait">
            
            {/* SCENE 1: DYNAMIC TYPING */}
            {stage === 1 && (
              <motion.div key={currentTopic} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="w-full max-w-sm">
                <div className="bg-[#0C0C0D] border border-white/10 rounded-2xl p-6 shadow-2xl">
                  <div className="flex items-center gap-4">
                    <Sparkles className="text-blue-500 shrink-0" size={20} />
                    <p className="text-sm md:text-base font-semibold text-white leading-relaxed">
                      {`Create presentation for "${currentTopic}"`.split("").map((c, i) => (
                        <motion.span key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}>{c}</motion.span>
                      ))}
                      <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="inline-block w-0.5 h-4 bg-blue-500 ml-1 align-middle" />
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCENE 2: LOADING */}
            {stage === 2 && (
              <motion.div key="s2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="w-16 h-16 rounded-full border-2 border-indigo-500 border-t-transparent mb-4" />
                <h4 className="text-white text-sm font-bold tracking-tight">Designing {currentTopic}...</h4>
              </motion.div>
            )}

            {/* SCENE 3: SLIDES */}
            {stage === 3 && (
              <motion.div key="s3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full h-full flex flex-col items-center justify-center">
                
                <div className="flex items-center gap-2 bg-emerald-500/10 px-4 py-1.5 rounded-full border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-widest mb-6">
                  <CheckCircle2 size={12} /> Slide {activeSlide + 1} Ready
                </div>

                <div className="relative w-full max-w-[480px] aspect-video">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSlide}
                      initial={{ opacity: 0, scale: 0.95, x: 20 }}
                      animate={{ opacity: 1, scale: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.95, x: -20 }}
                      className="absolute inset-0 rounded-2xl border border-white/10 bg-[#0A0A0B] overflow-hidden shadow-2xl"
                    >
                      <img src={slidesData[activeSlide].img} className="absolute inset-0 w-full h-full object-cover opacity-30" alt="" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                      
                      <div className="relative p-6 h-full flex flex-col justify-end">
                        <div className="w-fit px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-500/30 text-[8px] font-black text-indigo-400 uppercase tracking-widest mb-2">Neural Draft</div>
                        <h4 className="text-xl md:text-2xl font-black text-white mb-2 leading-tight tracking-tighter uppercase">{slidesData[activeSlide].t}</h4>
                        <p className="text-[10px] text-zinc-400 leading-relaxed max-w-[90%] line-clamp-2">{slidesData[activeSlide].d}</p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-8 flex flex-col items-center gap-4">
                  <div className="flex gap-2">
                    {slidesData.map((_, i) => (
                      <div key={i} className={`h-1 rounded-full transition-all duration-500 ${i === activeSlide ? 'w-8 bg-indigo-500' : 'w-2 bg-white/10'}`} />
                    ))}
                  </div>
                  <div className="flex gap-3 scale-90">
                    <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-zinc-600"><ChevronLeft size={16} /></div>
                    <button className="px-6 py-2 bg-white text-black font-black text-[10px] uppercase tracking-widest rounded-xl">Finalize Presentation</button>
                    <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-zinc-600"><ChevronRight size={16} /></div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}