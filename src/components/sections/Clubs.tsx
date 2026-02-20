'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';
import { Code, Globe, TrendingUp, Heart, Users } from 'lucide-react';

export default function Clubs() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const yBg = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

    const clubRoadmap = [
        {
            id: 'C-01',
            role: 'IT Secretary & Developer',
            org: "Daffodil Entrepreneur's Club",
            url: 'https://www.facebook.com/daffodilentrepreneursclub/',
            icon: Code,
            pos: { x: '75%', y: '15%' }
        },
        {
            id: 'C-02',
            role: 'Active Member',
            org: 'SBSF Club',
            url: 'https://www.facebook.com/SBSForum',
            icon: Globe,
            pos: { x: '38.4%', y: '25.9%' }
        },
        {
            id: 'C-03',
            role: 'Workflow Specialist',
            org: 'Business Development Club',
            url: 'https://www.facebook.com/DIUBDC',
            icon: TrendingUp,
            pos: { x: '26.25%', y: '50%' }
        },
        {
            id: 'C-04',
            role: 'Volunteer Member',
            org: 'Daffodil Blood Donation Club',
            url: 'https://www.facebook.com/DIUBEC.BD',
            icon: Heart,
            pos: { x: '38.4%', y: '74.1%' }
        },
        {
            id: 'C-05',
            role: 'Local Manager',
            org: 'BK Shanti Songton',
            url: '#',
            icon: Users,
            pos: { x: '75%', y: '85%' }
        }
    ];

    return (
        <section ref={containerRef} id="clubs" className="relative h-screen w-full bg-black overflow-hidden flex flex-col justify-between font-sans">

            {/* BACKGROUND */}
            <motion.div
                style={{ y: yBg }}
                className="absolute inset-0 z-0 h-[110%] -top-[5%]"
            >
                <div className="relative w-full h-full">
                    <Image
                        src="/Babul Hossen Shuvo 27.jpg"
                        alt="Club Activities"
                        fill
                        className="object-cover opacity-20 grayscale-[0.8] contrast-150 object-center scale-105"
                        priority
                    />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#000000_90%)] opacity-95" />
                    <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black to-transparent" />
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
                    <span className="text-[10px] md:text-[12px] font-black text-white/40 uppercase tracking-[0.8em] italic">Leadership & Club Activities</span>
                    <div className="h-[1px] w-48 bg-white/20" />
                </motion.div>
            </div>

            {/* CONNECTING PATH (Desktop) - Circular C-shape */}
            <div className="absolute inset-0 z-10 w-full max-w-7xl hidden md:block mx-auto pointer-events-none">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 1000" preserveAspectRatio="none">
                    <motion.path
                        d="M 750 150 C 100 150, 100 850, 750 850"
                        fill="none"
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth="1"
                        strokeDasharray="10 10"
                    />
                    <motion.path
                        d="M 750 150 C 100 150, 100 850, 750 850"
                        fill="none"
                        stroke="rgba(255,255,255,0.3)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 2.5 }}
                    />
                </svg>
            </div>

            {/* ROADMAP NODES (Desktop) */}
            <div className="relative z-20 w-full max-w-7xl flex-grow hidden md:block mx-auto min-h-0">
                {clubRoadmap.map((point, index) => (
                    <motion.div
                        key={point.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.8 }}
                        className="absolute flex items-center gap-6 group"
                        style={{
                            top: point.pos.y,
                            left: point.pos.x,
                            transform: 'translate(-50%, -50%)'
                        }}
                    >
                        <div className="relative flex-shrink-0">
                            <div className="w-5 h-5 rounded-full bg-white border-2 border-white/50 shadow-[0_0_20px_rgba(255,255,255,0.2)] relative z-20 transition-transform duration-500 group-hover:scale-125" />
                        </div>

                        <div className="w-[280px] flex flex-col text-left">
                            <h3 className="text-xl lg:text-3xl font-black text-white uppercase italic tracking-tighter leading-none mb-1 transition-colors group-hover:text-white/80">
                                {point.role}
                            </h3>
                            <span className="text-[11px] font-black text-white/30 uppercase tracking-[0.2em]">{point.org}</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* MOBILE ADAPTATION (Perfect Fit) */}
            <div className="md:hidden relative z-10 w-full px-8 flex-grow flex flex-col justify-center gap-6 py-8 min-h-0 overflow-hidden">
                {clubRoadmap.map((point, i) => (
                    <motion.div
                        key={point.id}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="relative pl-6 border-l border-white/10 py-1"
                    >
                        <div className="absolute -left-[5px] top-2.5 w-2.5 h-2.5 rounded-full bg-white border border-black" />
                        <h3 className="text-lg sm:text-2xl font-black text-white uppercase italic tracking-tighter leading-none mb-0.5">{point.role}</h3>
                        <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest leading-none">{point.org}</span>
                    </motion.div>
                ))}
            </div>

            {/* FOOTER LABEL */}
            <div className="relative z-10 w-full text-center pb-12 opacity-10 hidden md:block shrink-0">
                <span className="text-[9px] font-black text-white uppercase tracking-[1.5em] italic">Building Networks & Communities</span>
            </div>
        </section>
    );
}
