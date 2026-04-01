import { Block } from '@/store/useProjectStore';

export interface Template {
  id: string;
  name: string;
  thumbnail: string;
  blocks: Block[];
}

export const TEMPLATES: Template[] = [
  {
    id: 'SaaS-Lander',
    name: 'SaaS Platform',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
    blocks: [
      { id: 'h-s', type: 'hero', content: { title: 'Scale Faster with Omreknow', subtitle: 'The all-in-one platform for high-performance SaaS builders.', buttonText: 'Get Started', bgImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&h=900&fit=crop' } },
      { id: 'f-s', type: 'features', content: { title: 'Engineered for Performance', items: [{ title: 'Global Edge', desc: 'Fast delivery.', icon: 'Globe' }, { title: 'Security', desc: 'Encrypted.', icon: 'Shield' }] } },
      { id: 'p-s', type: 'pricing', content: {} },
      { id: 'c-s', type: 'cta', content: { title: 'Join the Revolution', subtitle: 'Start today.', buttonText: 'Sign Up' } }
    ]
  },
  {
    id: 'AI-Startup',
    name: 'AI Intelligence',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop',
    blocks: [
      { id: 'h-ai', type: 'hero', content: { title: 'AI-Native Development', subtitle: 'Harness the power of neural networks for your web apps.', buttonText: 'Explore Models', bgImage: 'https://images.unsplash.com/photo-1620712943543-bcc4628c675b?w=1600&h=900&fit=crop' } },
      { id: 'f-ai', type: 'features', content: { title: 'Next-Gen Capabilities', items: [{ title: 'ML Ops', desc: 'Automated pipelines.', icon: 'Cpu' }, { title: 'Data Viz', desc: 'Insightful charts.', icon: 'Monitor' }] } },
      { id: 'c-ai', type: 'cta', content: { title: 'Train Your Brand', subtitle: 'The AI era is here.', buttonText: 'Get API Access' } }
    ]
  },
  {
    id: 'Digital-Agency',
    name: 'Creative Agency',
    thumbnail: 'https://images.unsplash.com/photo-1542744094-24638eff58bb?w=400&h=300&fit=crop',
    blocks: [
      { id: 'h-ag', type: 'hero', content: { title: 'We Build Digital Brillance', subtitle: 'An award-winning agency focused on design and strategy.', buttonText: 'Our Work', bgImage: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1600&h=900&fit=crop' } },
      { id: 'f-ag', type: 'features', content: { title: 'Services', items: [{ title: 'UI/UX', desc: 'User centric.', icon: 'Layout' }, { title: 'Marketing', desc: 'Growth focus.', icon: 'Zap' }] } },
      { id: 'c-ag', type: 'cta', content: { title: 'Let\'s Collaborate', subtitle: 'Transform your brand.', buttonText: 'Hire Us' } }
    ]
  },
  {
    id: 'Fitness-Gym',
    name: 'Elite Fitness',
    thumbnail: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop',
    blocks: [
      { id: 'h-fit', type: 'hero', content: { title: 'Unleash Your Potential', subtitle: 'The definitive training platform for elite athletes.', buttonText: 'Join the Lab', bgImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&h=900&fit=crop' } },
      { id: 'f-fit', type: 'features', content: { title: 'Why Elite?', items: [{ title: 'Pro Coaching', desc: 'Expert guidance.', icon: 'Zap' }, { title: 'Nutrition', desc: 'Smart plans.', icon: 'Cpu' }] } },
      { id: 'p-fit', type: 'pricing', content: {} }
    ]
  },
  {
    id: 'Law-Firm',
    name: 'Legal Partners',
    thumbnail: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=400&h=300&fit=crop',
    blocks: [
      { id: 'h-law', type: 'hero', content: { title: 'Justice with Integrity', subtitle: 'Premier legal assistance for complex corporate cases.', buttonText: 'Consult Us', bgImage: 'https://images.unsplash.com/photo-1453728013993-6d66e9c9123a?w=1600&h=900&fit=crop' } },
      { id: 'f-law', type: 'features', content: { title: 'Practices', items: [{ title: 'Corporate', desc: 'Business law.', icon: 'Shield' }, { title: 'IP Law', desc: 'Intellectual property.', icon: 'Globe' }] } },
      { id: 'c-law', type: 'cta', content: { title: 'Protect Your Assets', subtitle: 'Speak to a lawyer today.', buttonText: 'Case Review' } }
    ]
  },
  {
    id: 'E-commerce-Lander',
    name: 'Modern Commerce',
    thumbnail: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=400&h=300&fit=crop',
    blocks: [
      { id: 'h-com', type: 'hero', content: { title: 'Premium Tech Wear', subtitle: 'Minimalist gear for the modern-day nomad.', buttonText: 'Shop New', bgImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&h=900&fit=crop' } },
      { id: 'f-com', type: 'features', content: { title: 'Quality First', items: [{ title: 'Durable', desc: 'Built to last.', icon: 'Shield' }, { title: 'Eco-Friendly', desc: 'Sustainable.', icon: 'Globe' }] } },
      { id: 'p-com', type: 'pricing', content: {} }
    ]
  },
  {
    id: 'EdTech-Course',
    name: 'Learning Mastery',
    thumbnail: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=300&fit=crop',
    blocks: [
      { id: 'h-ed', type: 'hero', content: { title: 'Master Any Skill', subtitle: 'Online courses taught by industry leaders and experts.', buttonText: 'Start Learning', bgImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&h=900&fit=crop' } },
      { id: 'f-ed', type: 'features', content: { title: 'The Platform', items: [{ title: 'Self-Paced', desc: 'Learn on your time.', icon: 'Monitor' }, { title: 'Certificates', desc: 'Verified skills.', icon: 'Shield' }] } },
      { id: 'c-ed', type: 'cta', content: { title: 'Ready to Upskill?', subtitle: 'Access 500+ premium courses.', buttonText: 'Browse Catalog' } }
    ]
  },
  {
    id: 'Mobile-App',
    name: 'App Landing',
    thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop',
    blocks: [
      { id: 'h-mob', type: 'hero', content: { title: 'Finance in Your Pocket', subtitle: 'The simplest way to track your expenses and save money.', buttonText: 'Download App', bgImage: 'https://images.unsplash.com/photo-1551288049-bbbda536639a?w=1600&h=900&fit=crop' } },
      { id: 'f-mob', type: 'features', content: { title: 'App Features', items: [{ title: 'Analytics', desc: 'Budget tracking.', icon: 'Monitor' }, { title: 'Cloud Sync', desc: 'Sync everywhere.', icon: 'Cloud' }] } },
      { id: 'c-mob', type: 'cta', content: { title: 'Join 1M+ Users', subtitle: 'Available on iOS and Android.', buttonText: 'Get the App' } }
    ]
  },
  {
    id: 'Real-Estate',
    name: 'Luxury Estates',
    thumbnail: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop',
    blocks: [
      { id: 'h-re', type: 'hero', content: { title: 'Find Your Sanctuary', subtitle: 'Exclusive luxury properties in the world\'s most vibrant cities.', buttonText: 'View Listings', bgImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&h=900&fit=crop' } },
      { id: 'f-re', type: 'features', content: { title: 'Our Properties', items: [{ title: 'Verified', desc: 'Quality checked.', icon: 'Shield' }, { title: 'Virtual Tours', desc: 'See it online.', icon: 'Monitor' }] } },
      { id: 'p-re', type: 'pricing', content: {} }
    ]
  },
  {
    id: 'Marketing-SaaS',
    name: 'Marketing Cloud',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bbbda536639a?w=400&h=300&fit=crop',
    blocks: [
      { id: 'h-mark', type: 'hero', content: { title: 'Marketing Precision', subtitle: 'Automate your growth and reach your target audience efficiently.', buttonText: 'Free Trial', bgImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&h=900&fit=crop' } },
      { id: 'f-mark', type: 'features', content: { title: 'Growth Engine', items: [{ title: 'Automation', desc: 'Email and Ads.', icon: 'Zap' }, { title: 'CRM', desc: 'Lead management.', icon: 'Layout' }] } },
      { id: 'p-mark', type: 'pricing', content: {} }
    ]
  },
  {
    id: 'Photography-Studio',
    name: 'Lens & Frame',
    thumbnail: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=400&h=300&fit=crop',
    blocks: [
      { id: 'h-photo', type: 'hero', content: { title: 'Capture Every Moment', subtitle: 'Commercial and wedding photography with a creative touch.', buttonText: 'View Gallery', bgImage: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1600&h=900&fit=crop' } },
      { id: 'f-photo', type: 'features', content: { title: 'Our Gear', items: [{ title: 'Full Frame', desc: 'Highest quality.', icon: 'Monitor' }, { title: 'Editing', desc: 'Post-production.', icon: 'Cpu' }] } },
      { id: 'c-photo', type: 'cta', content: { title: 'Book Your Session', subtitle: 'Available for international bookings.', buttonText: 'Check Dates' } }
    ]
  },
  {
    id: 'FinTech-Bank',
    name: 'Digital Banking',
    thumbnail: 'https://images.unsplash.com/photo-1550565118-3a14e8d0386f?w=400&h=300&fit=crop',
    blocks: [
      { id: 'h-fin', type: 'hero', content: { title: 'Next-Gen Banking', subtitle: 'No fees, no borders. The bank that grows with your ambition.', buttonText: 'Open Account', bgImage: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=1600&h=900&fit=crop' } },
      { id: 'f-fin', type: 'features', content: { title: 'Safe & Easy', items: [{ title: 'Vault', desc: 'Auto-savings.', icon: 'Shield' }, { title: 'Global Cards', desc: 'Pay anywhere.', icon: 'Globe' }] } },
      { id: 'p-fin', type: 'pricing', content: {} }
    ]
  }
];
