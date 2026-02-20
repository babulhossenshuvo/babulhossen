'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
    Layers, Car, ShoppingCart, Smartphone, Search, ArrowRight,
    Zap, ExternalLink, Code2, Globe, ShieldCheck,
    ChevronUp, ChevronDown, ArrowUpRight, Cpu
} from 'lucide-react';
import { useState, useCallback, useMemo } from 'react';
import Image from 'next/image';

/* ─── CATEGORIES ────────────────────────────────────────── */
const categories = [
    { name: 'All', icon: Layers },
    { name: 'Rideshare', icon: Car },
    { name: 'Delivery', icon: Smartphone },
    { name: 'Ecommerce', icon: ShoppingCart },
    { name: 'Multi Service', icon: Zap },
];

/* ─── PROJECTS DATA ─────────────────────────────────────── */
const ventureProjects = [
    { id: 'v1', title: 'Uber Clone', category: 'Rideshare', sub: 'Global Ride-Hailing Platform', image: '/uber.webp', color: '#ffffff', tech: ['React Native', 'Node.js', 'Redis'], features: ['Real-time Dispatch', 'Dynamic Pricing', 'Multi-region'] },
    { id: 'v2', title: 'Indrive Clone', category: 'Rideshare', sub: 'P2P Bidding System', image: '/indrive.webp', color: '#ffffff', tech: ['Flutter', 'Python', 'Firebase'], features: ['Bid Matching', 'Transparent Pricing', 'Analytics'] },
    { id: 'v3', title: 'Gojek Clone', category: 'Multi Service', sub: 'Asia Super-App Empire', image: '/gojrk.webp', color: '#ffffff', tech: ['Java', 'Swift', 'Go'], features: ['25+ Services', 'Unified Account', 'Logistics'] },
    { id: 'v4', title: 'Talabt Clone', category: 'Delivery', sub: 'Food Logistics Network', image: '/food.webp', color: '#ffffff', tech: ['Next.js', 'NestJS', 'PostgreSQL'], features: ['Predictive Routing', 'Kitchen API', 'Auto Dispatch'] },
    { id: 'v5', title: 'Foodpanda Clone', category: 'Delivery', sub: 'Q-Commerce Delivery Engine', image: '/food.webp', color: '#ffffff', tech: ['Vue.js', 'FastAPI', 'Docker'], features: ['Dark Store Opt', 'Promo Engine', 'Load Resilience'] },
    { id: 'v6', title: 'DoorDash Clone', category: 'Delivery', sub: 'Food Logistics', image: '/food.webp', color: '#ffffff', tech: ['Kotlin', 'Elixir', 'Kafka'], features: ['Fleet Management', 'POS Integration', 'Smart Route'] },
    { id: 'v7', title: 'Shopify Clone', category: 'Ecommerce', sub: 'Multi-vendor Builder', image: '/grocery.webp', color: '#ffffff', tech: ['Next.js', 'Stripe', 'Vercel'], features: ['Store Builder', 'Payment Gateway', 'SEO Tools'] },
];

export default function Projects() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [activeIndex, setActiveIndex] = useState(0);

    const filtered = useMemo(() =>
        activeCategory === 'All' ? ventureProjects : ventureProjects.filter(p => p.category === activeCategory),
        [activeCategory]
    );

    const active = filtered[activeIndex] ?? filtered[0];

    const prev = useCallback(() => setActiveIndex(i => Math.max(0, i - 1)), []);
    const next = useCallback(() => setActiveIndex(i => Math.min(filtered.length - 1, i + 1)), [filtered.length]);

    return (
        <section id="projects" className="relative w-full h-screen bg-black overflow-hidden flex flex-col font-sans">

            {/* ── Background Layer ── */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
                <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
            </div>

            <div className="relative z-10 flex flex-col h-full w-full max-w-[1600px] mx-auto overflow-hidden">

                {/* ── TOP HEADER (Adaptive Height) ── */}
                <header className="flex flex-col lg:flex-row lg:items-end justify-between px-5 sm:px-8 lg:px-12 pt-20 pb-4 lg:pt-36 lg:pb-8 border-b border-white/5 shrink-0 bg-black/40 backdrop-blur-sm">
                    <div className="mb-4 lg:mb-0">
                        <div className="flex items-center gap-2 mb-1 lg:mb-3">
                            <span className="text-[8px] lg:text-[10px] font-black text-white/30 uppercase tracking-[0.6em]">Portfolio Vault</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl lg:text-7xl font-black text-white italic uppercase tracking-tighter leading-none">
                            ARCHITECTURAL <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}>VAULT</span>
                        </h2>
                    </div>

                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
                        {categories.map(cat => (
                            <button
                                key={cat.name}
                                onClick={() => { setActiveCategory(cat.name); setActiveIndex(0); }}
                                className={`px-4 py-2 rounded-full text-[8px] lg:text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeCategory === cat.name ? 'bg-white text-black' : 'text-white/30 hover:text-white hover:bg-white/5'}`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </header>

                {/* ── MAIN CONTENT (Slide View) ── */}
                <main className="flex-grow flex flex-col lg:grid lg:grid-cols-12 min-h-0 overflow-hidden">

                    {/* LEFT LIST (Desktop Only) */}
                    <aside className="lg:col-span-3 border-r border-white/5 overflow-y-auto no-scrollbar py-8 hidden lg:block">
                        <div className="px-8 space-y-2">
                            {filtered.map((p, i) => (
                                <button
                                    key={p.id}
                                    onClick={() => setActiveIndex(i)}
                                    className={`w-full group flex items-center gap-4 py-4 px-5 rounded-2xl transition-all ${i === activeIndex ? 'bg-white/10 border border-white/10' : 'hover:bg-white/[0.02] border border-transparent'}`}
                                >
                                    <div className={`w-1 h-8 rounded-full transition-all ${i === activeIndex ? 'bg-white' : 'bg-white/5'}`} />
                                    <div className="text-left">
                                        <div className={`text-sm font-black uppercase tracking-tight ${i === activeIndex ? 'text-white' : 'text-white/20 group-hover:text-white/40'}`}>
                                            {p.title}
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </aside>

                    {/* CONTENT CORE (Responsive Fit) */}
                    <div className="lg:col-span-9 flex flex-col sm:flex-row h-full min-h-0">

                        {/* Mockup Display (Shrinks on Mobile) */}
                        <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative h-[40%] sm:h-full">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={active?.id}
                                    initial={{ opacity: 0, scale: 0.9, y: 30 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 1.1, y: -20 }}
                                    transition={{ duration: 0.8 }}
                                    className="relative w-full max-w-[120px] sm:max-w-[220px] lg:max-w-[280px] aspect-[9/19] rounded-[2rem] lg:rounded-[3rem] border-8 lg:border-[12px] border-[#111] overflow-hidden shadow-2xl"
                                >
                                    <Image src={active?.image || '/food.webp'} alt={active?.title} fill className="object-cover grayscale opacity-80" />
                                    <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/5" />
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Description (Smart Sizing) */}
                        <div className="lg:w-[450px] shrink-0 p-6 lg:p-14 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/5 bg-black/40 h-[60%] sm:h-full min-h-0 overflow-hidden">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={active?.id + '-details'}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="h-full flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="flex items-center gap-3 mb-4 lg:mb-8">
                                            <div className="w-8 h-px bg-white/20" />
                                            <span className="text-[8px] lg:text-[10px] font-black text-white/30 uppercase tracking-[0.4em]">Project Detail</span>
                                        </div>
                                        <h3 className="text-3xl lg:text-5xl font-black text-white italic uppercase tracking-tighter leading-none mb-2 mt-4 lg:mt-8">
                                            {active?.title}
                                        </h3>
                                        <p className="text-white/40 text-[10px] lg:text-lg font-bold italic leading-tight mb-6 lg:mb-12">
                                            {active?.sub}
                                        </p>

                                        <div className="space-y-4 lg:space-y-8">
                                            <div>
                                                <div className="text-[8px] lg:text-[9px] font-black text-white/20 uppercase tracking-[0.4em] mb-3 lg:mb-4">System Logic</div>
                                                <div className="space-y-2 lg:space-y-3">
                                                    {active?.features.slice(0, 3).map((f, i) => (
                                                        <div key={i} className="flex items-center gap-3 text-white/50">
                                                            <div className="w-1 h-1 rounded-full bg-white/30" />
                                                            <span className="text-[9px] lg:text-[12px] font-black uppercase tracking-widest leading-none">{f}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                                        <div className="flex flex-col">
                                            <span className="text-[8px] text-white/20 font-black uppercase tracking-widest">Global Status</span>
                                            <span className="text-[10px] lg:text-sm text-white font-black italic uppercase tracking-tighter">Live Core</span>
                                        </div>
                                        <button className="flex items-center gap-2 px-6 lg:px-8 py-3 lg:py-4 bg-white text-black rounded-full font-black text-[9px] lg:text-[10px] uppercase tracking-widest">
                                            Inquire <ArrowUpRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </main>

                {/* ── FOOTER TOOLBAR (Compact) ── */}
                <footer className="shrink-0 px-6 lg:px-12 py-4 lg:py-6 border-t border-white/5 flex items-center justify-between bg-black">
                    <div className="flex items-center gap-8 lg:gap-16">
                        <div className="flex items-center gap-3">
                            <span className="text-[7px] lg:text-[9px] text-white/20 font-black uppercase tracking-widest">Vault Capacity</span>
                            <span className="text-[10px] lg:text-sm text-white font-black uppercase tracking-tight tracking-tighter italic">280 + Modules</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <button onClick={prev} disabled={activeIndex === 0} className="p-3 lg:p-4 rounded-xl border border-white/5 hover:bg-white/5 text-white/20 hover:text-white disabled:opacity-0 transition-all">
                            <ChevronUp className="w-5 h-5 -rotate-90" />
                        </button>
                        <div className="text-[9px] lg:text-[11px] font-black text-white/40 uppercase tracking-widest px-4">
                            {String(activeIndex + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
                        </div>
                        <button onClick={next} disabled={activeIndex >= filtered.length - 1} className="p-3 lg:p-4 rounded-xl border border-white/5 hover:bg-white/5 text-white/20 hover:text-white disabled:opacity-0 transition-all">
                            <ChevronUp className="w-5 h-5 rotate-90" />
                        </button>
                    </div>
                </footer>
            </div>

            <style>{`
                .no-scrollbar::-webkit-scrollbar { display: none; }
                .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
                h2, h3, span { text-shadow: 0 4px 20px rgba(0,0,0,0.8); }
            `}</style>
        </section>
    );
}
