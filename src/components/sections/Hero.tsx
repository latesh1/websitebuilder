import React from 'react';
import { motion } from 'framer-motion';
import { Editable } from '@/components/builder/Editable';

interface HeroProps {
  title: string;
  subtitle: string;
  buttonText: string;
  bgImage?: string;
  onUpdate?: (updates: any) => void;
}

export const Hero: React.FC<HeroProps & { styles?: any }> = ({ title, subtitle, buttonText, bgImage, onUpdate, styles }) => {
  const handleUpdate = (field: string, value: string) => {
    if (onUpdate) onUpdate({ [field]: value });
  };

  return (
    <section 
      style={{ 
        backgroundColor: styles?.bgColor || 'transparent', 
        color: styles?.textColor || 'inherit',
        backgroundImage: bgImage ? `url(${bgImage})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      className="relative py-32 px-6 overflow-hidden flex flex-col items-center text-center transition-all"
    >
      {bgImage && <div className="absolute inset-0 bg-black/40 z-0" />}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl relative z-10"
      >
        <Editable 
          text={title} 
          onChange={(v) => handleUpdate('title', v)}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent block"
        />
        <Editable 
          text={subtitle} 
          onChange={(v) => handleUpdate('subtitle', v)}
          className="text-xl text-primary/70 mb-10 max-w-2xl mx-auto block"
          style={{ color: styles?.textColor || 'inherit' }}
        />
        <div className="flex gap-4 justify-center">
          <div className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:scale-105 transition-transform">
            <Editable 
              text={buttonText} 
              onChange={(v) => handleUpdate('buttonText', v)}
            />
          </div>
          <button className="px-8 py-4 bg-white/60 text-primary rounded-full font-medium border border-primary/20 hover:bg-white/80 transition-all">
            Learn More
          </button>
        </div>
      </motion.div>
    </section>
  );
};
