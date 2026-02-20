'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import {
    GraduationCap, Award, MapPin,
    Calendar, Sparkles, Trophy, Globe, Star
} from 'lucide-react';

/* ─── SIMPLIFIED EDUCATIONAL MILESTONES DATA ────────────────── */
const milestones = [
    {
        id: 'hsc',
        tag: 'Higher Secondary',
        period: '2020 – 2021',
        title: 'Govt. Shahid Sirajuddin Hosain College',
        dept: 'Science Background',
        location: 'Dhaka, Bangladesh',
        result: 'GPA 4.67 / 5.0',
        logo: '/collage.png',
    },
    {
        id: 'uni',
        tag: 'Undergraduate Degree',
        period: '2022 – 2025',
        title: 'Daffodil International University',
        dept: 'Innovation & Entrepreneurship',
        location: 'Dhaka, Bangladesh',
        result: 'CGPA 3.5+',
        logo: '/daffodil.png',
    },
    {
        id: 'diploma',
        tag: 'Professional Diploma',
        period: '2023 – 2024',
        title: "Daffodil Int'l Professional Training",
        dept: 'Software Engineering (AI)',
        location: 'Dhaka, Bangladesh',
        result: 'CERTIFIED',
        logo: '/dipti.png',
    },
];

export default function Education() {
    return (
        <section id="education" className="relative w-full h-screen bg-black overflow-hidden flex flex-col font-sans">

            {/* ── Background Video Layer ── */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    src="/education.mp4"
                    className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale-[0.2] contrast-125 pointer-events-none"
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#000000_85%)] opacity-90" />
                <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black to-transparent" />
            </div>

            <div className="relative z-10 flex flex-col h-full w-full max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 pt-20 pb-6 lg:pt-36 lg:pb-12">

                {/* ── HEADER (Compact for Slide) ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-4 lg:mb-16 shrink-0"
                >
                    <div className="flex items-center justify-center lg:justify-start gap-2 mb-2 lg:mb-4">
                        <Sparkles className="w-3.5 h-3.5 text-white/30" />
                        <span className="text-[8px] sm:text-[10px] text-white/20 font-black uppercase tracking-[0.6em]">Academic Journey</span>
                    </div>
                    <h2 className="text-3xl sm:text-6xl lg:text-7xl xl:text-8xl font-black text-white italic uppercase tracking-tighter leading-[0.85] text-center lg:text-left">
                        EDUCATIONAL <span className="text-transparent" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.4)' }}>MILESTONES</span>
                    </h2>
                </motion.div>

                {/* ── CARD GRID (Adaptive for Perfect Slide Fit) ── */}
                <div className="flex-grow min-h-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-10 h-full">
                        {milestones.map((item, idx) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1, duration: 0.8 }}
                                className="group relative flex flex-col bg-white/[0.02] border border-white/5 backdrop-blur-md rounded-2xl sm:rounded-[2.5rem] p-4 sm:p-6 lg:p-10 hover:border-white/20 transition-all duration-700 shadow-2xl overflow-hidden min-h-0"
                            >
                                {/* Accent Glow */}
                                <div className="absolute top-0 right-0 w-24 h-24 bg-white/[0.03] rounded-full blur-[40px]" />

                                {/* Header Info */}
                                <div className="flex justify-between items-start mb-3 sm:mb-6 lg:mb-8 shrink-0">
                                    <div className="w-10 h-10 sm:w-16 sm:h-16 bg-white rounded-xl sm:rounded-2xl overflow-hidden p-1 shrink-0">
                                        <Image src={item.logo} alt={item.title} width={64} height={64} className="w-full h-full object-contain" />
                                    </div>
                                    <div className="text-right">
                                        <div className="text-[7px] sm:text-[10px] text-white font-black uppercase tracking-widest">{item.period}</div>
                                        <div className="text-[7px] sm:text-[9px] text-white/20 font-black uppercase tracking-widest leading-none">{item.tag}</div>
                                    </div>
                                </div>

                                {/* Main Info (Adaptive Typography) */}
                                <div className="flex flex-col flex-grow min-h-0 justify-between">
                                    <div>
                                        <h3 className="text-sm sm:text-2xl lg:text-3xl font-black text-white italic uppercase tracking-tighter leading-none mb-1 sm:mb-3">
                                            {item.title}
                                        </h3>
                                        <p className="text-white/40 text-[8px] sm:text-[13px] font-black uppercase tracking-widest mb-2 sm:mb-6 border-b border-white/5 pb-2">
                                            {item.dept}
                                        </p>
                                    </div>

                                    <div className="mt-auto">
                                        <div className="flex items-center gap-2 text-white/20 mb-2 sm:mb-8">
                                            <MapPin className="w-3 h-3" />
                                            <span className="text-[7px] sm:text-[9px] font-black uppercase tracking-[0.2em]">{item.location}</span>
                                        </div>

                                        <div className="flex items-center justify-between pt-2 border-t border-white/5">
                                            <span className="text-[7px] text-white/30 font-black uppercase tracking-[0.4em]">Result</span>
                                            <div className="px-3 py-1 lg:px-5 lg:py-2 bg-white/5 border border-white/10 text-white rounded-full font-black text-[8px] sm:text-xs italic tracking-tighter">
                                                {item.result}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* ── STATS FOOTER (Compact) ── */}
                <footer className="shrink-0 mt-4 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex gap-8 sm:gap-20">
                        {[
                            { label: 'Foundations', val: '03' },
                            { label: 'Awards', val: '04+' },
                        ].map((s, i) => (
                            <div key={i} className="flex flex-col items-center sm:items-start leading-none">
                                <div className="text-xl sm:text-4xl font-black text-white italic tracking-tighter">{s.val}</div>
                                <div className="text-[6px] sm:text-[8px] text-white/20 font-black uppercase tracking-[0.4em]">{s.label}</div>
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-full shadow-lg">
                        <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-black" />
                        <span className="text-[7px] sm:text-[10px] font-black uppercase tracking-widest leading-none">Global Excellence Certified</span>
                    </div>
                </footer>
            </div>
        </section>
    );
}
