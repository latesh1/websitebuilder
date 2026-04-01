import { create } from 'zustand';

export interface GlobalStyles {
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  headingFont: string;
  borderRadius: string;
}

export interface Block {
  id: string;
  type: 'hero' | 'features' | 'pricing' | 'cta' | 'navbar' | 'footer' | 'gallery' | 'contact';
  title?: string;
  content: any;
  styles?: {
    textColor?: string;
    bgColor?: string;
  };
}

interface ProjectState {
  blocks: Block[];
  selectedBlockId: string | null;
  globalStyles: GlobalStyles;
  addBlock: (block: Block) => void;
  removeBlock: (id: string) => void;
  updateBlock: (id: string, content: any) => void;
  updateStyles: (id: string, styles: any) => void;
  updateGlobalStyles: (styles: Partial<GlobalStyles>) => void;
  selectBlock: (id: string | null) => void;
  reorderBlocks: (startIndex: number, endIndex: number) => void;
  setBlocks: (blocks: Block[]) => void;
}

const getInitialTemplate = (): Block[] => [
  {
    id: 'hero-1',
    type: 'hero',
    title: 'Hero Section',
    content: { title: 'Omreknow: The Future of Digital Creation', subtitle: 'A precision-engineered platform designed to help you build, launch, and scale modern web experiences in record time.', buttonText: 'Start Building' }
  },
  {
    id: 'features-1',
    type: 'features',
    title: 'Features Section',
    content: { 
      items: [
        { title: 'Edge Analytics', desc: 'Real-time performance data directly from the edge.', icon: 'Zap' },
        { title: 'Global CDN', desc: 'Distribute your content across 300+ global nodes.', icon: 'Globe' },
        { title: 'Smart Previews', desc: 'Instant visual feedback across every device.', icon: 'Monitor' },
        { title: 'Security First', desc: 'Built-in DDoS protection and SSL by default.', icon: 'Shield' }
      ]
    }
  },
  { id: 'pricing-1', type: 'pricing', title: 'Pricing Section', content: {} },
  { id: 'cta-1', type: 'cta', title: 'Final CTA', content: { title: 'Ready to elevate your project?', subtitle: 'Join 10,000+ top-tier developers and designers today.', buttonText: 'Join Now' } }
];

export const useProjectStore = create<ProjectState>((set) => ({
  blocks: getInitialTemplate(),
  selectedBlockId: null,
  globalStyles: {
    primaryColor: '#6366f1',
    secondaryColor: '#f43f5e',
    fontFamily: 'Inter, sans-serif',
    headingFont: 'Outfit, sans-serif',
    borderRadius: '1.5rem',
  },
  
  addBlock: (block) => set((state) => ({ 
    blocks: [...state.blocks, block] 
  })),

  setBlocks: (blocks) => set({ blocks, selectedBlockId: null }),
  
  removeBlock: (id) => set((state) => ({ 
    blocks: state.blocks.filter((b) => b.id !== id),
    selectedBlockId: state.selectedBlockId === id ? null : state.selectedBlockId
  })),
  
  updateBlock: (id, content) => set((state) => ({
    blocks: state.blocks.map((b) => b.id === id ? { ...b, content: { ...b.content, ...content } } : b)
  })),

  updateStyles: (id, styles) => set((state) => ({
    blocks: state.blocks.map((b) => b.id === id ? { ...b, styles: { ...b.styles, ...styles } } : b)
  })),

  updateGlobalStyles: (styles) => set((state) => ({
    globalStyles: { ...state.globalStyles, ...styles }
  })),
  
  selectBlock: (id) => set({ selectedBlockId: id }),
  
  reorderBlocks: (startIndex, endIndex) => set((state) => {
    const result = Array.from(state.blocks);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    return { blocks: result };
  }),
}));
