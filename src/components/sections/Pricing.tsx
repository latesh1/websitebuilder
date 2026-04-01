import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Editable } from '@/components/builder/Editable';

interface PricingProps {
  title?: string;
  subtitle?: string;
  plans?: any[];
  onUpdate?: (updates: any) => void;
}

export const Pricing: React.FC<PricingProps & { styles?: any }> = ({ title, subtitle, plans, onUpdate, styles }) => {
  const defaultPlans = [
    { name: 'Starter', price: '$0', desc: 'Perfect for side projects.', features: ['1 Project', '10 Sites', 'Basic CMS'] },
    { name: 'Pro', price: '$24', desc: 'The ultimate professional choice.', features: ['10 Projects', '100 Sites', 'Advanced AI features'], spotlight: true },
    { name: 'Enterprise', price: 'Custom', desc: 'Custom solutions for companies.', features: ['Unlimited Projects', 'Dedicated Support', 'API Access'] },
  ];

  const displayPlans = plans || defaultPlans;

  const handleUpdate = (field: string, value: string) => {
    if (onUpdate) onUpdate({ [field]: value });
  };

  const handlePlanUpdate = (index: number, field: string, value: string) => {
    if (onUpdate) {
      const newPlans = [...displayPlans];
      newPlans[index] = { ...newPlans[index], [field]: value };
      onUpdate({ plans: newPlans });
    }
  };

  return (
    <section 
      style={{ backgroundColor: styles?.bgColor || '#f9f9fb', color: styles?.textColor || 'inherit' }}
      className="py-24 px-12 overflow-hidden relative transition-colors"
    >
      <div className="absolute top-0 right-0 w-1/4 h-1/4 bg-primary/5 blur-[120px] rounded-full" />
      <div className="max-w-7xl mx-auto space-y-12 relative z-10 text-center">
        <div className="space-y-4">
          <Editable 
            text={title || "Flexible Pricing Plans"} 
            onChange={(v) => handleUpdate('title', v)}
            tag="h2"
            className="text-4xl font-extrabold tracking-tight block text-primary"
            style={{ color: styles?.textColor || 'inherit' }}
          />
          <Editable 
            text={subtitle || "Choose the plan that fits your growth and ambition perfectly."} 
            onChange={(v) => handleUpdate('subtitle', v)}
            tag="p"
            className="text-primary/70 text-lg max-w-2xl mx-auto block"
            style={{ color: styles?.textColor || 'inherit' }}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-primary">
          {displayPlans.map((plan, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`p-8 rounded-3xl border border-border bg-white text-left space-y-6 flex flex-col hover:shadow-2xl hover:shadow-primary/5 transition-all ${plan.spotlight ? 'ring-2 ring-primary ring-inset ring-offset-4 ring-offset-studio-bg' : ''}`}
            >
              <div className="space-y-2">
                <Editable 
                  text={plan.name} 
                  onChange={(v) => handlePlanUpdate(i, 'name', v)}
                  tag="h3"
                  className="font-bold text-xl block text-primary"
                  style={{ color: styles?.textColor || 'inherit' }}
                />
                <Editable 
                  text={plan.desc} 
                  onChange={(v) => handlePlanUpdate(i, 'desc', v)}
                  tag="p"
                  className="text-primary/70 text-sm leading-relaxed block"
                  style={{ color: styles?.textColor || 'inherit' }}
                />
              </div>
              <div className="text-4xl font-extrabold flex items-baseline text-primary">
                <Editable 
                  text={plan.price} 
                  onChange={(v) => handlePlanUpdate(i, 'price', v)}
                  className="block"
                  style={{ color: styles?.textColor || 'inherit' }}
                />
                <span className="text-sm font-medium opacity-60 ml-1">/mo</span>
              </div>
              <ul className="space-y-3 flex-1">
                {plan.features.map((f: string, j: number) => (
                  <li key={j} className="flex items-center gap-3 text-sm text-primary/70 w-full">
                    <Check size={16} className="text-primary flex-shrink-0" /> 
                    <Editable 
                      text={f} 
                      onChange={(v) => {
                        const newPlans = [...displayPlans];
                        newPlans[i].features = [...newPlans[i].features];
                        newPlans[i].features[j] = v;
                        if (onUpdate) onUpdate({ plans: newPlans });
                      }}
                      className="block w-full"
                      style={{ color: styles?.textColor || 'inherit' }}
                    />
                  </li>
                ))}
              </ul>
              <button 
                className={`w-full py-4 rounded-xl font-bold transition-all ${
                  plan.spotlight 
                    ? 'bg-primary text-white shadow-lg shadow-primary/25' 
                    : 'bg-primary/5 text-primary border border-primary/10 hover:bg-primary/10'
                }`}
              >
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
