import React from 'react';
import { Editable } from '@/components/builder/Editable';

interface CTAProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  bgImage?: string;
  onUpdate?: (updates: any) => void;
}

export const CTA: React.FC<CTAProps & { styles?: any }> = ({ title, subtitle, buttonText, bgImage, onUpdate, styles }) => {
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
      className="py-24 px-12 relative overflow-hidden text-center transition-all"
    >
      {!bgImage && (
        <>
          <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-primary/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 right-0 w-1/4 h-1/4 bg-accent/20 blur-[120px] rounded-full" />
        </>
      )}
      {bgImage && <div className="absolute inset-0 bg-black/50 z-0" />}

      <div className="max-w-4xl mx-auto space-y-10 relative z-10">
        <Editable 
          text={title || "Ready to build your next big thing?"} 
          onChange={(v) => handleUpdate('title', v)}
          tag="h2"
          className="text-4xl md:text-6xl font-extrabold tracking-tight block"
          style={{ color: styles?.textColor || 'inherit' }}
        />
        <Editable 
          text={subtitle || "Join 10,000+ creators building fast, modern websites with Omreknow."} 
          onChange={(v) => handleUpdate('subtitle', v)}
          tag="p"
          className="text-xl leading-relaxed font-medium block"
          style={{ color: styles?.textColor || 'inherit', opacity: 0.8 }}
        />
        <div className="flex gap-4 justify-center">
          <div className="px-10 py-5 bg-white text-primary rounded-full font-extrabold shadow-2xl hover:scale-105 active:scale-95 transition-all">
            <Editable 
              text={buttonText || "Get Started Now"} 
              onChange={(v) => handleUpdate('buttonText', v)}
            />
          </div>
          <button className="px-10 py-5 bg-white/60 text-primary rounded-full font-extrabold hover:bg-white/80 transition-all border border-primary/20">
            Talk to Sales
          </button>
        </div>
      </div>
    </section>
  );
};
