'use client';

import { motion } from 'framer-motion';
import {
    Globe, Users2, Sparkles, ArrowUpRight
} from 'lucide-react';
import Image from 'next/image';

/* ── Client List (Purely Text-Based) ── */
const localClientList = [
    "Avanti", "Ureedo", "Tweende", "Fominoo",
    "Yoovic", "Ziabb", "Drivo", "Verbtech"
];

const platforms = [
    {
        id: 'fiverr',
        name: 'Fiverr',
        badge: 'Top Seller',
        url: 'https://www.fiverr.com/babulhossen'
    },
    {
        id: 'upwork',
        name: 'Upwork',
        badge: 'Top Rated+',
        url: 'https://www.upwork.com/freelancers/~0177ade46e033230a1'
    },
    {
        id: 'freelancer',
        name: 'Freelancer',
        badge: 'Preferred',
        url: 'https://www.freelancer.com/u/babulhossenshuvo'
    }
];

export default function FreelancePlatforms() {
    return (
        <section id="freelance" className="relative w-full h-screen flex flex-col overflow-hidden bg-black">

            {/* ── Background Layer ── */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/Babul Hossen Shuvo 32.jpg"
                    alt="Background"
                    fill
                    className="object-cover object-[75%_25%] grayscale opacity-40 transition-opacity duration-1000"
                    priority
                />
                <div className="absolute inset-0 bg-black/50" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black to-transparent" />
            </div>

            <div className="relative z-10 flex flex-col h-full w-full max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 pt-24 pb-6 lg:pt-36 lg:pb-12 text-white">

                {/* ── Header Area ── */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="shrink-0 mb-6 lg:mb-14 text-center lg:text-left"
                >
                    <div className="flex items-center justify-center lg:justify-start gap-2 mb-2 lg:mb-5">
                        <Sparkles className="w-3.5 h-3.5 text-white/40" />
                        <span className="text-[8px] lg:text-[11px] text-white/30 font-black uppercase tracking-[0.6em] lg:tracking-[0.8em]">Market Authority</span>
                    </div>
                    <h2 className="text-3xl sm:text-6xl lg:text-8xl xl:text-9xl font-black text-white italic uppercase tracking-tighter leading-[0.8] mb-4">
                        GLOBAL <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.8)' }}>PRESENCE</span>
                    </h2>
                </motion.div>

                {/* ── Platforms Grid (Smart Vertical Fit) ── */}
                <div className="flex-grow flex flex-col justify-around min-h-0">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-20">
                        {platforms.map((p, idx) => (
                            <motion.a
                                key={p.id}
                                href={p.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 * idx }}
                                className="group relative flex flex-col items-center lg:items-start justify-center"
                            >
                                <h3 className="text-4xl sm:text-6xl lg:text-8xl font-black text-white italic uppercase tracking-tighter group-hover:text-white transition-all duration-500 leading-none [text-shadow:0_10px_30px_rgba(0,0,0,0.8)] opacity-30 group-hover:opacity-100">
                                    {p.name}
                                </h3>
                                <div className="text-[8px] lg:text-[12px] font-black uppercase tracking-[0.2em] text-white/20 group-hover:text-white/60 mt-1 lg:mt-3 flex items-center gap-2">
                                    <span className="hidden lg:block w-0 h-[1px] bg-white group-hover:w-8 transition-all duration-500" />
                                    {p.badge}
                                </div>
                            </motion.a>
                        ))}
                    </div>

                    {/* ── Strategic Client Network (Compact for Slide) ── */}
                    <div className="shrink-0 mt-8 lg:mt-16">
                        <div className="flex items-center gap-4 mb-6 lg:mb-12 opacity-20">
                            <div className="h-[1px] flex-1 bg-white/20" />
                            <span className="text-[8px] lg:text-[11px] font-black text-white uppercase tracking-[0.6em] whitespace-nowrap italic">Strategic Client Network</span>
                            <div className="h-[1px] flex-1 bg-white/20" />
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 lg:gap-10">
                            {localClientList.map((name, i) => (
                                <div key={i} className="flex justify-center items-center opacity-40 hover:opacity-100 transition-opacity">
                                    <span className="text-[10px] sm:text-sm lg:text-lg font-black uppercase tracking-[0.2em] text-white/90 text-center italic">
                                        {name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── Footer Stripe ── */}
                <footer className="shrink-0 mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        <div className="flex items-center gap-2">
                            <Users2 className="w-3.5 h-3.5 text-white/30" />
                            <span className="text-[8px] lg:text-[10px] text-white/40 font-black uppercase tracking-widest leading-none">150+ Scale Assets</span>
                        </div>
                        <div className="hidden sm:flex items-center gap-2">
                            <Globe className="w-3.5 h-3.5 text-white/30" />
                            <span className="text-[8px] lg:text-[10px] text-white/40 font-black uppercase tracking-widest leading-none">Global Reach Platform</span>
                        </div>
                    </div>
                    <div className="text-[8px] lg:text-[11px] text-white/20 font-black uppercase tracking-[0.4em] italic">
                        Strategic Tech Partner
                    </div>
                </footer>
            </div>

            <style jsx>{`
                h2, h3, span { text-shadow: 0 4px 20px rgba(0,0,0,0.8); }
            `}</style>
        </section>
    );
}
