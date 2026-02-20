'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';

export default function Experience() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const yBg = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

    const stats = [
        { v: '03', l: 'CORE SECTORS', c: 'text-white' },
        { v: '06+', l: 'YEARS EXP.', c: 'text-white' },
        { v: '280+', l: 'GLOBAL NODES', c: 'text-white' }
    ];

    const roadmap = [
        {
            id: 'S-01',
            date: '2022 - PRESENT',
            role: 'Top Rated Freelancer',
            org: 'Fiverr, Upwork & Freelancer',
            links: [
                { label: 'Fiverr', url: 'https://www.fiverr.com/proalvi1/' },
                { label: 'Freelancer', url: 'https://www.freelancer.com/u/proalvi' }
            ],
            align: 'right',
            pos: { x: '75%', y: '20%' }
        },
        {
            id: 'S-02',
            date: '2024 - PRESENT',
            role: 'Founder & CEO',
            org: 'Joldisoft Technologies',
            url: 'http://joldisoft.com/',
            align: 'right',
            pos: { x: '35%', y: '50%' }
        },
        {
            id: 'S-03',
            date: '2025 - PRESENT',
            role: 'Managing Director (MD)',
            org: 'dShopex LLC',
            url: 'https://dshopex.com/',
            align: 'right',
            pos: { x: '75%', y: '80%' }
        }
    ];

    return (
        <section ref={containerRef} id="experience" className="relative h-screen w-full bg-black overflow-hidden flex flex-col justify-between">
            {/* BACKGROUND - Cinematic Team Backdrop */}
            <motion.div
                style={{ y: yBg }}
                className="absolute inset-0 z-0 h-[110%] -top-[5%]"
            >
                <div className="relative w-full h-full">
                    <Image
                        src="/IMG-20241225-WA0012.jpg"
                        alt="Strategic Team"
                        fill
                        className="object-cover opacity-35 grayscale object-center scale-105"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-80" />
                </div>
            </motion.div>

            {/* TOP HEADER */}
            <div className="relative z-10 w-full container-custom pt-24 lg:pt-36 shrink-0">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-start gap-2"
                >
                    <span className="text-[10px] md:text-[12px] font-black text-white/40 uppercase tracking-[0.8em] italic">Work Experience</span>
                    <div className="h-[1px] w-32 bg-white/20" />
                </motion.div>
            </div>

            {/* STRATEGIC C-SHAPE ROADMAP (Desktop Only) */}
            <div className="relative z-10 w-full max-w-7xl flex-grow hidden md:block mx-auto min-h-0">
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 1000" fill="none">
                    <motion.path
                        d="M 750 200 C 100 200, 100 800, 750 800"
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth="1"
                        strokeDasharray="10 10"
                    />
                    <motion.path
                        d="M 750 200 C 100 200, 100 800, 750 800"
                        stroke="rgba(255,255,255,0.2)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 0.4 }}
                        viewport={{ once: true }}
                        transition={{ duration: 2.5 }}
                    />
                </svg>

                {roadmap.map((point: any, index) => (
                    <motion.div
                        key={point.id}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2, duration: 0.8 }}
                        className="absolute flex items-center gap-10 group cursor-pointer"
                        style={{
                            top: point.pos.y,
                            left: point.pos.x,
                            transform: 'translate(-50%, -50%)'
                        }}
                    >
                        <div className="relative flex-shrink-0">
                            <div className="w-5 h-5 rounded-full bg-white border-2 border-white/50 shadow-[0_0_20px_rgba(255,255,255,0.2)] relative z-20 transition-transform duration-500 group-hover:scale-125" />
                        </div>

                        <div className="w-[320px] flex flex-col text-left">
                            <span className="text-[11px] font-black text-white/30 uppercase tracking-widest mb-1">{point.date}</span>
                            <div className="relative inline-block">
                                <h3 className="text-3xl lg:text-4xl font-black text-white uppercase italic tracking-tighter leading-none mb-1 transition-all group-hover:text-white group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                                    {point.role}
                                </h3>
                            </div>
                            <div className="flex items-center gap-3 mt-1">
                                <div className="w-6 h-[1px] bg-white/10" />
                                <span className="text-[13px] font-bold text-white/20 uppercase tracking-widest leading-none">{point.org}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* MOBILE ADAPTATION (Perfect Fit) */}
            <div className="md:hidden relative z-10 w-full px-8 flex-grow flex flex-col justify-center gap-8 min-h-0 py-6 overflow-hidden">
                {roadmap.map((point, i) => (
                    <motion.div
                        key={point.id}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="relative pl-6 border-l border-white/10 py-1"
                    >
                        <div className="absolute -left-[5px] top-3 w-2.5 h-2.5 rounded-full bg-white border border-black" />
                        <span className="text-[8px] font-black text-white/20 block mb-1 uppercase tracking-widest">{point.date}</span>
                        <h3 className="text-xl sm:text-2xl font-black text-white uppercase italic tracking-tighter leading-none mb-1">{point.role}</h3>
                        <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest leading-none">{point.org}</span>
                    </motion.div>
                ))}
            </div>

            {/* FOOTER STATS */}
            <div className="relative z-20 w-full container-custom pb-10 shrink-0">
                <div className="flex flex-col md:flex-row items-end justify-between gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-8 md:gap-16 px-4"
                    >
                        {stats.map((s, i) => (
                            <div key={i} className="flex flex-col items-center md:items-start group leading-none">
                                <span className={`text-2xl md:text-3xl font-black italic tracking-tighter mb-1 transition-transform group-hover:scale-110 text-white`}>{s.v}</span>
                                <span className="text-[7px] md:text-[8px] font-black text-white/20 uppercase tracking-[0.4em]">{s.l}</span>
                            </div>
                        ))}
                    </motion.div>

                    <div className="opacity-10 hidden md:block">
                        <span className="text-[8px] font-black text-white uppercase tracking-[1.5em] italic">Architecting Growth</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
