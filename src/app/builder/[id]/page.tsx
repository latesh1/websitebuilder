"use client";

import React, { useState } from 'react';
import { useProjectStore, Block } from '@/store/useProjectStore';
import { TEMPLATES } from '@/lib/templates';
import { Hero } from '@/components/sections/Hero';
import { Features } from '@/components/sections/Features';
import { Pricing } from '@/components/sections/Pricing';
import { CTA } from '@/components/sections/CTA';
import { 
  Plus, 
  Settings, 
  Layers, 
  Layout, 
  Type, 
  Image as ImageIcon, 
  Monitor, 
  Smartphone, 
  ChevronLeft, 
  Save, 
  Play, 
  Trash2,
  Move,
  Search,
  Eye,
  Share2,
  Cloud,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type NavItem = 'templates' | 'elements' | 'text' | 'layers' | 'settings';

export default function BuilderPage() {
  const { 
    blocks, 
    addBlock, 
    removeBlock, 
    updateBlock, 
    updateStyles, 
    selectBlock, 
    selectedBlockId, 
    setBlocks 
  } = useProjectStore();
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [activeNav, setActiveNav] = useState<NavItem>('templates');
  const [zoom, setZoom] = useState(85);
  
  const handleAddBlock = (type: Block['type']) => {
    const newBlock: Block = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      content: getDefaults(type)
    };
    addBlock(newBlock);
  };

  const getDefaults = (type: Block['type']) => {
    switch(type) {
      case 'hero': return { title: 'New Hero Section', subtitle: 'Describe your product here.', buttonText: 'Click Me' };
      case 'features': return { title: 'Our Features', items: [{title: 'Feature 1', desc: 'Desc 1', icon: 'Zap'}] };
      case 'cta': return { title: 'Ready to start?', subtitle: 'Sign up today.', buttonText: 'Start Now' };
      default: return {};
    }
  };

  const NavRailItem = ({ id, icon: Icon, label }: { id: NavItem, icon: any, label: string }) => (
    <button 
      onClick={() => setActiveNav(id)}
      className={`w-full flex flex-col items-center justify-center py-4 transition-all hover:bg-white/5 relative ${activeNav === id ? 'text-white border-l-2 border-primary' : 'text-zinc-400 opacity-60'}`}
    >
      <Icon size={20} spellCheck />
      <span className="text-[10px] mt-1 font-medium">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-[#111] overflow-hidden text-zinc-100 font-sans">
      {/* 1. Nav Rail (Leftmost thin bar) */}
      <nav className="w-[72px] bg-[#18191b] border-r border-white/5 flex flex-col items-center py-4 z-40">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center mb-8 shadow-lg shadow-primary/20">
          <span className="font-black text-white text-xl">O</span>
        </div>
        
        <NavRailItem id="templates" icon={Layout} label="Templates" />
        <NavRailItem id="elements" icon={Plus} label="Elements" />
        <NavRailItem id="layers" icon={Layers} label="Layers" />
        <NavRailItem id="settings" icon={Settings} label="Settings" />
        
        <div className="mt-auto w-full flex flex-col items-center">
          <div className="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center border border-white/10 mb-4 overflow-hidden">
            <span className="text-[10px] font-bold">AS</span>
          </div>
        </div>
      </nav>

      {/* 2. Secondary Sidebar (Dynamic content) */}
      <aside className="w-80 bg-[#252627] border-r border-white/5 flex flex-col z-30 shadow-2xl relative">
        <div className="p-5 flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-400 capitalize">{activeNav}</h2>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-8 scrollbar-hide">
          {activeNav === 'templates' && (
            <div className="space-y-4">
              <div className="relative mb-6">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input 
                  placeholder="Search templates..."
                  className="w-full bg-zinc-800 border border-white/5 rounded-lg py-2 pl-9 pr-4 text-xs outline-none focus:border-primary/50 transition-all"
                />
              </div>
              <div className="grid grid-cols-1 gap-4">
                {TEMPLATES.map((tpl) => (
                  <button 
                    key={tpl.id}
                    onClick={() => setBlocks(JSON.parse(JSON.stringify(tpl.blocks)))}
                    className="group relative rounded-xl overflow-hidden aspect-[16/10] border border-white/5 hover:border-primary/50 transition-all bg-zinc-900 shadow-xl"
                  >
                    <img src={tpl.thumbnail} alt={tpl.name} className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
                    
                    {/* Hover Overlay (Canva Style) */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4">
                       <div className="px-4 py-2 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-xl mb-2 translate-y-4 group-hover:translate-y-0 transition-transform">
                         Apply Template
                       </div>
                       <span className="text-[10px] text-zinc-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity delay-100">Click to use this layout</span>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-4 group-hover:opacity-0 transition-opacity">
                      <span className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">Layout</span>
                      <span className="text-xs font-bold text-white">{tpl.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeNav === 'elements' && (
            <div className="space-y-6">
               <div className="grid grid-cols-2 gap-3">
                {['hero', 'features', 'pricing', 'cta'].map((type) => (
                  <button 
                    key={type}
                    onClick={() => handleAddBlock(type as any)}
                    className="flex flex-col items-center justify-center p-4 rounded-xl bg-zinc-800 border border-white/5 hover:border-primary/50 hover:bg-zinc-700 transition-all group gap-2"
                  >
                    <div className="w-8 h-8 rounded-lg bg-zinc-700 flex items-center justify-center group-hover:text-primary transition-colors">
                      <Plus size={18} />
                    </div>
                    <span className="text-[10px] font-bold capitalize tracking-wider">{type}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeNav === 'layers' && (
            <div className="space-y-2">
              {blocks.map((block, idx) => (
                <div 
                  key={block.id}
                  onClick={() => selectBlock(block.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer group transition-all ${selectedBlockId === block.id ? 'bg-primary text-white' : 'bg-zinc-800 border border-white/5 hover:border-primary/30 text-zinc-400'}`}
                >
                  <Move size={14} className="opacity-40" />
                  <span className="text-xs font-bold capitalize">{block.type} Layer</span>
                  <button onClick={(e) => { e.stopPropagation(); removeBlock(block.id); }} className="ml-auto opacity-0 group-hover:opacity-100 p-1 hover:bg-black/20 rounded">
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
              {blocks.length === 0 && <p className="text-xs text-center py-12 text-zinc-600">No layers added yet.</p>}
            </div>
          )}
        </div>
      </aside>

      {/* 3. Main Workspace Area */}
      <main className="flex-1 flex flex-col relative bg-[#000]">
        {/* Top Header */}
        <header className="h-[72px] bg-[#18191b] border-b border-white/5 flex items-center justify-between px-6 z-20">
          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 text-xs font-bold text-zinc-400 hover:text-white transition-colors">
              <ChevronLeft size={14} /> File
            </button>
            <div className="w-[1px] h-4 bg-white/10" />
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-tight">Main Landing Page</span>
              <span className="px-1.5 py-0.5 rounded bg-zinc-800 text-[10px] text-zinc-500 font-bold uppercase tracking-tighter border border-white/5 leading-none">Draft</span>
            </div>
          </div>

          <div className="flex items-center bg-zinc-800/50 p-1 rounded-xl border border-white/5">
            <button 
              onClick={() => setDevice('desktop')}
              className={`p-2 px-4 rounded-lg flex items-center gap-2 transition-all ${device === 'desktop' ? 'bg-zinc-700 shadow-xl text-primary' : 'text-zinc-500'}`}
            >
              <Monitor size={14} /> <span className="text-[10px] font-bold">Desktop</span>
            </button>
            <button 
              onClick={() => setDevice('mobile')}
              className={`p-2 px-4 rounded-lg flex items-center gap-2 transition-all ${device === 'mobile' ? 'bg-zinc-700 shadow-xl text-primary' : 'text-zinc-500'}`}
            >
              <Smartphone size={14} /> <span className="text-[10px] font-bold">Mobile</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
             <div className="flex items-center gap-1 text-zinc-500 mr-2">
               <Cloud size={14} /> <span className="text-[10px]">Saved</span>
             </div>
             <button className="p-2.5 bg-zinc-800 hover:bg-zinc-700 border border-white/10 rounded-xl transition-all">
               <Share2 size={16} />
             </button>
             <button className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl font-black text-xs shadow-lg shadow-primary/30 hover:scale-105 active:scale-95 transition-all">
               <Save size={16} /> Publish Site
             </button>
          </div>
        </header>

        {/* The Workspace Surface */}
        <div className="flex-1 overflow-auto bg-[#1a1b1c] p-12 transition-all flex justify-center items-start scrollbar-hide relative">
          <div 
            style={{ zoom: `${zoom}%`, transformOrigin: 'top center' }}
            className={`shadow-[0_48px_100px_rgba(0,0,0,0.5)] transition-all duration-700 bg-white min-h-[90vh] pb-32 relative ${device === 'desktop' ? 'w-full max-w-[1440px]' : 'w-[400px] border-[12px] border-zinc-900 rounded-[3rem]'}`}
          >
            {/* Selection Toolbar (Canva Style) */}
            {selectedBlockId && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute -top-16 left-1/2 -translate-x-1/2 z-[100] px-4 py-2 bg-white rounded-xl shadow-2xl border border-zinc-200 flex items-center gap-4 text-zinc-900 whitespace-nowrap"
              >
                <div className="flex items-center gap-1 border-r border-zinc-100 pr-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#6366f1]">Editing:</span>
                  <span className="text-xs font-black capitalize">{blocks.find(b => b.id === selectedBlockId)?.type}</span>
                </div>
                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-1.5 text-xs font-bold hover:text-[#6366f1] transition-colors"><Plus size={14} /> Duplicate</button>
                  <button className="flex items-center gap-1.5 text-xs font-bold hover:text-[#6366f1] transition-colors"><Move size={14} /> Position</button>
                  <button className="flex items-center gap-1.5 text-xs font-bold hover:text-[#6366f1] transition-colors"><Play size={14} /> Animate</button>
                </div>
              </motion.div>
            )}

            <AnimatePresence mode="popLayout">
              {blocks.length === 0 ? (
                <div className="flex-1 min-h-[600px] flex flex-col items-center justify-center p-24 text-center space-y-4">
                   <div className="w-24 h-24 rounded-[3rem] bg-zinc-50 border-2 border-dashed border-zinc-200 flex items-center justify-center text-zinc-300">
                    <Layout size={40} />
                  </div>
                  <h2 className="text-3xl font-black text-black">What will you design today?</h2>
                  <p className="text-zinc-400 max-w-sm text-sm">
                    Select a template to start fast or drag an element to build from scratch.
                  </p>
                </div>
              ) : (
                blocks.map((block) => (
                  <div 
                    key={block.id} 
                    onClick={(e) => { e.stopPropagation(); selectBlock(block.id); }}
                    className={`relative transition-all group group/section ${selectedBlockId === block.id ? 'z-10 ring-[2px] ring-[#6366f1] ring-offset-[4px]' : 'hover:ring-[1px] hover:ring-primary/40'}`}
                  >
                    {/* Canva Style Selection Handles */}
                    {selectedBlockId === block.id && (
                      <>
                        <div className="absolute -top-1 -left-1 w-2.5 h-2.5 bg-white border-2 border-[#6366f1] rounded-full z-50 shadow-sm" />
                        <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white border-2 border-[#6366f1] rounded-full z-50 shadow-sm" />
                        <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-white border-2 border-[#6366f1] rounded-full z-50 shadow-sm" />
                        <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-white border-2 border-[#6366f1] rounded-full z-50 shadow-sm" />
                      </>
                    )}

                    {block.type === 'hero' && <Hero {...block.content} styles={block.styles} onUpdate={(c) => updateBlock(block.id, c)} />}
                    {block.type === 'features' && <Features {...block.content} styles={block.styles} onUpdate={(c) => updateBlock(block.id, c)} />}
                    {block.type === 'pricing' && <Pricing {...block.content} styles={block.styles} onUpdate={(c) => updateBlock(block.id, c)} />}
                    {block.type === 'cta' && <CTA {...block.content} styles={block.styles} onUpdate={(c) => updateBlock(block.id, c)} />}
                  </div>
                ))
              )}
            </AnimatePresence>

            {/* Bottom "Add Page" Mockup */}
            <div className="flex items-center justify-center py-12 border-t border-dashed border-zinc-200 mt-20">
               <button onClick={() => handleAddBlock('hero')} className="flex items-center gap-2 px-6 py-2.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-900 rounded-full text-xs font-black transition-all">
                 <Plus size={14} /> Add page
               </button>
            </div>
          </div>
        </div>

        {/* Bottom Status Bar - Refined like Canva */}
        <footer className="h-12 bg-[#18191b] border-t border-white/5 flex items-center justify-between px-6 z-20">
          <div className="flex items-center gap-6">
             <button className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-2 hover:text-white transition-colors">
               <Layers size={14} /> Grid View
             </button>
             <div className="w-[1px] h-3 bg-white/5" />
             <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">
               Pages <span className="text-white ml-1">1 / 1</span>
             </div>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4">
               <button onClick={() => setZoom(Math.max(10, zoom - 10))} className="text-zinc-500 hover:text-white transition-colors"><Plus size={14} className="rotate-45" /></button>
               <div className="relative w-32 h-1 bg-zinc-800 rounded-full group cursor-pointer">
                 <div className="absolute top-0 left-0 h-full bg-primary rounded-full" style={{ width: `${(zoom - 10) / 1.9}%` }} />
                 <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg border border-zinc-400 group-hover:scale-125 transition-transform" style={{ left: `${(zoom - 10) / 1.9}%` }} />
               </div>
               <span className="text-[10px] font-black text-white w-10 text-center">{zoom}%</span>
               <button onClick={() => setZoom(Math.min(200, zoom + 10))} className="text-zinc-500 hover:text-white transition-colors"><Plus size={14} /></button>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="text-zinc-400 hover:text-white transition-colors">
                <Search size={16} />
              </button>
              <button className="text-zinc-400 hover:text-white transition-colors">
                <Monitor size={16} />
              </button>
            </div>
          </div>
        </footer>
      </main>

      {/* 4. Properties/Inspector Bar (Right) */}
      <aside className="w-[300px] bg-[#18191b] border-l border-white/5 flex flex-col z-40 relative">
        <div className="h-[72px] px-6 border-b border-white/5 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Inspector</span>
          <Settings size={14} className="text-zinc-500" />
        </div>
        
        <div className="p-6 space-y-8 overflow-y-auto flex-1 scrollbar-hide">
          {!selectedBlockId ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-30">
               <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center">
                 <Settings size={20} />
               </div>
               <p className="text-[10px] font-medium uppercase tracking-widest">Select an element<br/>to edit properties</p>
            </div>
          ) : (
            <div className="space-y-6">
              {(() => {
                const block = blocks.find(b => b.id === selectedBlockId);
                if (!block) return null;

                const colors = [
                  { name: 'Primary', hex: '#6366f1' },
                  { name: 'Dark', hex: '#0f172a' },
                  { name: 'Slate', hex: '#64748b' },
                  { name: 'White', hex: '#ffffff' },
                  { name: 'Soft', hex: '#f8fafc' },
                  { name: 'Rose', hex: '#f43f5e' },
                  { name: 'Amber', hex: '#f59e0b' },
                  { name: 'Emerald', hex: '#10b981' },
                ];

                return (
                  <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="space-y-3">
                       <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Section Type</label>
                       <div className="bg-zinc-800/80 p-4 rounded-2xl border border-white/5 text-xs font-bold capitalize flex items-center gap-3 backdrop-blur-md">
                         <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                         {block.type} section
                       </div>
                    </div>

                    <div className="space-y-4 pt-4">
                       <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                         <Monitor size={12} /> Design & Style
                       </label>
                       
                       <div className="space-y-6 bg-zinc-900/50 p-5 rounded-2xl border border-white/5">
                         {/* Background Image (For Hero/CTA) */}
                         {(block.type === 'hero' || block.type === 'cta') && (
                           <div className="space-y-3">
                             <span className="text-[10px] font-bold text-zinc-400">Background Image URL</span>
                             <div className="relative group">
                               <ImageIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-primary" />
                               <input 
                                 type="text"
                                 placeholder="Paste image URL..."
                                 value={block.content.bgImage || ''}
                                 onChange={(e) => updateBlock(block.id, { bgImage: e.target.value })}
                                 className="w-full bg-zinc-800 border border-white/5 rounded-xl py-2.5 pl-9 pr-4 text-[10px] outline-none focus:border-primary/50 transition-all font-mono"
                               />
                             </div>
                             <p className="text-[8px] text-zinc-500">Tip: Use Unsplash for high-quality photos.</p>
                           </div>
                         )}

                         {/* Text Color Picker */}
                         <div className="space-y-3">
                           <span className="text-[10px] font-bold text-zinc-400">Text Color</span>
                           <div className="flex flex-wrap gap-2">
                             {colors.map(c => (
                               <button 
                                 key={c.hex}
                                 onClick={() => updateStyles(block.id, { textColor: c.hex })}
                                 className={`w-6 h-6 rounded-full border-2 transition-all hover:scale-110 ${block.styles?.textColor === c.hex ? 'border-primary ring-2 ring-primary/20' : 'border-white/5'}`}
                                 style={{ backgroundColor: c.hex }}
                                 title={c.name}
                               />
                             ))}
                             <div className="relative">
                               <input 
                                  type="color" 
                                  className="w-6 h-6 rounded-full bg-transparent border-0 cursor-pointer overflow-hidden p-0"
                                  onChange={(e) => updateStyles(block.id, { textColor: e.target.value })}
                               />
                             </div>
                           </div>
                         </div>

                         {/* Background Color Picker */}
                         <div className="space-y-3">
                           <span className="text-[10px] font-bold text-zinc-400">Section Background</span>
                           <div className="flex flex-wrap gap-2">
                             {colors.map(c => (
                               <button 
                                 key={c.hex}
                                 onClick={() => updateStyles(block.id, { bgColor: c.hex })}
                                 className={`w-6 h-6 rounded-full border-2 transition-all hover:scale-110 ${block.styles?.bgColor === c.hex ? 'border-primary ring-2 ring-primary/20' : 'border-white/5'}`}
                                 style={{ backgroundColor: c.hex }}
                                 title={c.name}
                               />
                             ))}
                             <div className="relative">
                               <input 
                                  type="color" 
                                  className="w-6 h-6 rounded-full bg-transparent border-0 cursor-pointer overflow-hidden p-0"
                                  onChange={(e) => updateStyles(block.id, { bgColor: e.target.value })}
                               />
                             </div>
                           </div>
                         </div>
                       </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-white/5">
                       <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                         <Type size={12} /> Content
                       </label>
                       <p className="text-[10px] text-zinc-500 leading-relaxed bg-primary/5 p-4 rounded-xl border border-primary/10 border-dashed italic">
                         ✨ Click directly on the canvas text elements to edit your content in real-time!
                       </p>
                    </div>

                    <div className="pt-8 mt-auto">
                       <button 
                        onClick={() => removeBlock(block.id)}
                        className="w-full py-4 bg-red-500/5 hover:bg-red-500/10 text-red-500 text-[10px] font-black uppercase tracking-widest rounded-2xl transition-all border border-red-500/10 flex items-center justify-center gap-2"
                       >
                         <Trash2 size={14} /> Delete Section
                       </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
