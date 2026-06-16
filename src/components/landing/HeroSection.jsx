import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLang } from './LangContext';

const LOGO_URL = 'https://media.base44.com/images/public/6a27524c36ed67b8975e754a/5a4cecdb6_PPC-blue.jpg';

const GALLERY = [
'https://media.base44.com/images/public/6a27524c36ed67b8975e754a/a7c9d1a6a_generated_image.png',
'https://media.base44.com/images/public/6a27524c36ed67b8975e754a/f553947be_generated_image.png',
'https://media.base44.com/images/public/6a27524c36ed67b8975e754a/d0ed12ded_generated_image.png',
'https://media.base44.com/images/public/6a27524c36ed67b8975e754a/aeb9e775c_generated_image.png'];


export default function HeroSection() {
  const { t } = useLang();
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setImgIndex((i) => (i + 1) % GALLERY.length), 3500);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center bg-white overflow-hidden">
      {/* Animated grid bg */}
      <div className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: 'linear-gradient(rgba(30,58,95,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(30,58,95,0.05) 1px, transparent 1px)',
        backgroundSize: '64px 64px'
      }} />
      
      {/* Left navy stripe */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#101C3E]" />
      {/* Teal radial glow right */}
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] -translate-y-1/2 translate-x-1/3 pointer-events-none"
      style={{ background: 'radial-gradient(circle, rgba(42,157,143,0.09) 0%, transparent 70%)' }} />
      

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-12 w-full pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/* LEFT — copy */}
          <div className="lg:col-span-6 space-y-7">
            {/* Big logo */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.05 }}
            className="flex items-center gap-3">
              
              <div className="w-8 h-px bg-[#2a9d8f]" />
              <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#2a9d8f]">{t.hero.tag}</span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading font-bold leading-[1.05] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(2.4rem, 4.5vw, 4.2rem)', color: '#0A0A0B' }}>
              
              <span style={{ color: '#101C3E' }} className="[font-family:'Sarabun',_ui-sans-serif,_system-ui,_sans-serif]">{t.hero.h1a}{' '}{t.hero.h1b}</span>
              <br />
              <span className="text-slate-400 font-light" style={{ fontSize: '52%', letterSpacing: '0em' }}>
                {t.hero.h1c}
              </span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}
            className="font-body text-slate-500 text-base md:text-lg leading-relaxed max-w-xl">
              
              {t.hero.sub}
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.38 }}
            className="flex flex-wrap gap-4">
              
              <Link
                to="/contact"
                className="px-8 py-4 text-white font-mono text-[11px] tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-xl inline-block"
                style={{ background: '#101C3E' }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#2a9d8f'}
                onMouseLeave={(e) => e.currentTarget.style.background = '#101C3E'}>
                
                {t.hero.cta1}
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 border font-mono text-[11px] tracking-[0.2em] uppercase text-[#101C3E] transition-all duration-300 hover:border-[#101C3E] hover:bg-slate-50 inline-block"
                style={{ borderColor: '#e2e8f0' }}>
                
                {t.hero.cta2}
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.55 }}
            className="flex gap-10 pt-6 border-t border-slate-100">
              
              {[t.hero.p1, t.hero.p2, t.hero.p3].map((s) =>
              <div key={s.l}>
                  <div className="font-display font-bold text-2xl" style={{ color: '#101C3E' }}>{s.v}</div>
                  <div className="font-mono text-[10px] text-slate-400 tracking-widest uppercase mt-1">{s.l}</div>
                </div>
              )}
            </motion.div>
          </div>

          {/* RIGHT — auto-cycling image gallery + pillars */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {/* Image slideshow */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative overflow-hidden"
              style={{ aspectRatio: '16/9', border: '1px solid rgba(30,58,95,0.1)' }}>
              
              <AnimatePresence mode="wait">
                <motion.img
                  key={imgIndex}
                  src={GALLERY[imgIndex]}
                  alt="PPC fabrication work"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.8 }}
                  className="absolute inset-0 w-full h-full object-cover" />
                
              </AnimatePresence>
              {/* Dot indicators */}
              <div className="absolute bottom-3 right-3 flex gap-1.5 z-10">
                {GALLERY.map((_, i) =>
                <button key={i} onClick={() => setImgIndex(i)}
                className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                style={{ background: i === imgIndex ? '#2a9d8f' : 'rgba(255,255,255,0.5)' }} />

                )}
              </div>
              {/* Corner label */}
              <div className="absolute top-3 left-3 font-mono text-[9px] tracking-widest text-white/60 bg-black/20 px-2 py-1 backdrop-blur-sm">
                [LIVE_WORK]
              </div>
            </motion.div>

            {/* 3 pillars */}
            <div className="grid grid-cols-3 gap-3">
              {t.pillars.map((p, i) =>
              <motion.div
                key={p.num}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="p-4 border border-slate-100 bg-white hover:border-[#2a9d8f] hover:shadow-sm transition-all duration-300 group cursor-default">
                
                  <div className="font-mono text-2xl font-light mb-2 transition-colors duration-300"
                style={{ color: i === 0 ? '#101C3E' : i === 1 ? '#2a9d8f' : '#64748b' }}>
                    {p.num}
                  </div>
                  <div className="font-body font-semibold text-[#0A0A0B] text-xs leading-snug">{p.label}</div>
                  <div className="w-0 h-px bg-[#2a9d8f] mt-2 group-hover:w-full transition-all duration-500" />
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        
        <span className="font-mono text-[10px] tracking-[0.3em] text-slate-300 uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}
        className="w-px h-8" style={{ background: 'linear-gradient(to bottom, #2a9d8f, transparent)' }} />
        
      </motion.div>
    </section>);

}