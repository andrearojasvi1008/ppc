import { motion } from 'framer-motion';
import { useLang } from './LangContext';

const images = [
{ src: 'https://media.base44.com/images/public/6a27524c36ed67b8975e754a/3dc2cb6da_generated_image.png', label: { en: 'Kitchen Hood', es: 'Campana Industrial' } },
{ src: 'https://media.base44.com/images/public/6a27524c36ed67b8975e754a/197ea7c71_generated_image.png', label: { en: 'SS Counter Unit', es: 'Módulo de Acero' } },
{ src: 'https://media.base44.com/images/public/6a27524c36ed67b8975e754a/b57498488_generated_image.png', label: { en: 'Residential Kitchen', es: 'Cocina Residencial' } },
{ src: 'https://media.base44.com/images/public/6a27524c36ed67b8975e754a/56fd9c64a_generated_image.png', label: { en: 'Wall Shelving', es: 'Repisas de Pared' } },
{ src: 'https://media.base44.com/images/public/6a27524c36ed67b8975e754a/522768937_generated_image.png', label: { en: 'Production Parts', es: 'Piezas de Producción' } },
{ src: 'https://media.base44.com/images/public/6a27524c36ed67b8975e754a/db928a613_generated_image.png', label: { en: 'CNC Laser Cut', es: 'Corte Láser CNC' } }];


export default function GallerySection() {
  const { lang } = useLang();

  return (
    <section className="py-24 bg-[#F5F7FA] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8 md:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-px bg-[#2a9d8f]" />
            <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#2a9d8f]">
              {lang === 'es' ? 'Galería de Trabajos' : 'Work Gallery'}
            </span>
          </div>
          <h2 className="font-bold text-[#0A0A0B] tracking-[-0.03em] [font-family:'Sarabun',_ui-sans-serif,_system-ui,_sans-serif]"
          style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
            {lang === 'es' ? 'Lo Que Fabricamos' : 'What We Fabricate'}
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {images.map((img, i) =>
          <motion.div
            key={img.src}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            className="relative overflow-hidden group cursor-default"
            style={{ aspectRatio: i === 0 || i === 3 ? '4/3' : '4/3' }}>
            
              <img
              src={img.src}
              alt={img.label[lang]}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            
              {/* Overlay */}
              <div className="absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
            style={{ background: 'linear-gradient(to top, rgba(16,28,62,0.85) 0%, transparent 60%)' }} />
            
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <span className="font-display font-semibold text-white text-sm">{img.label[lang]}</span>
                <div className="w-8 h-px bg-[#2a9d8f] mt-1" />
              </div>
              <div className="absolute top-3 right-3 font-mono text-[9px] tracking-widest text-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                [{String(i + 1).padStart(2, '0')}]
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}