'use client';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useMotionTemplate } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Globe, Shield, Zap, TrendingUp } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

export default function Hero() {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const cursorBackground = useMotionTemplate`radial-gradient(800px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.05), transparent 85%)`;

    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    const [roleIndex, setRoleIndex] = useState(0);
    const roles = ["Founder & CEO", "Venture Architect", "Strategy Lead", "Growth Consultant"];

    useEffect(() => {
        const timer = setInterval(() => setRoleIndex((p) => (p + 1) % roles.length), 3500);
        return () => clearInterval(timer);
    }, []);

    return (
        <section ref={containerRef} className="relative h-screen w-full bg-black overflow-hidden flex items-center justify-center font-sans">

            {/* Immersive Parallax Background */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/Babul Hossen Shuvo 25.jpg"
                    alt="Babul Hossen"
                    fill
                    className="object-cover opacity-60 grayscale object-center md:object-[center_20%] scale-105"
                    priority
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
            </div>

            <motion.div
                className="pointer-events-none fixed inset-0 z-10 opacity-30 mix-blend-soft-light hidden md:block"
                style={{ background: cursorBackground }}
            />

            {/* Content Core */}
            <div className="relative z-20 w-full max-w-7xl px-6 flex flex-col items-center text-center">

                {/* Identity Header */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 lg:mb-14 shrink-0"
                >
                    <span className="text-[9px] md:text-[10px] font-black text-white/40 uppercase tracking-[0.5em] border-y border-white/5 py-2 px-8 inline-block whitespace-nowrap">
                        Joldisoft Technologies
                    </span>
                </motion.div>

                {/* Branded Typography */}
                <div className="relative mb-10 lg:mb-20 shrink-0">
                    <h1 className="text-[14vw] sm:text-[12vw] md:text-[8vw] lg:text-[7vw] font-black leading-[0.8] md:leading-[0.75] tracking-tighter uppercase italic text-white flex flex-col items-center">
                        <motion.span
                            initial={{ x: -30, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }}
                        >
                            Business
                        </motion.span>
                        <motion.span
                            initial={{ x: 30, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="text-transparent"
                            style={{ WebkitTextStroke: '1px rgba(255,255,255,0.8)' }}
                        >
                            Mindset
                        </motion.span>
                    </h1>
                </div>

                {/* Core Narrative & Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="max-w-4xl w-full shrink-0"
                >
                    <div className="mb-8 md:mb-12 inline-flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        <AnimatePresence mode="wait">
                            <motion.span
                                key={roleIndex}
                                initial={{ y: 10, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -10, opacity: 0 }}
                                className="text-lg sm:text-2xl md:text-3xl font-black text-white uppercase tracking-[0.2em] italic"
                            >
                                {roles[roleIndex]}
                            </motion.span>
                        </AnimatePresence>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-14 md:gap-24">
                        {[
                            { l: 'Projects', v: '150+', icon: TrendingUp },
                            { l: 'Clients', v: '90+', icon: Globe },
                            { l: 'Exp. Years', v: '5+', icon: Zap }
                        ].map((stat, i) => (
                            <div key={i} className="flex flex-col items-center group leading-none">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="text-2xl sm:text-4xl md:text-5xl font-black text-white italic tracking-tighter leading-none">{stat.v}</span>
                                </div>
                                <span className="text-[7px] md:text-[9px] font-black text-white/20 uppercase tracking-[0.4em]">{stat.l}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Industrial Design Coordinate Overlays */}
            <div className="absolute left-6 bottom-10 flex-col items-start gap-6 opacity-20 pointer-events-none hidden lg:flex">
                <div className="h-px w-32 bg-white/20" />
                <div className="flex flex-col gap-1">
                    <span className="text-[8px] font-black text-white uppercase tracking-[0.4em]">System Status: Online</span>
                    <span className="text-[8px] font-black text-white uppercase tracking-[0.4em]">Market Reach: Global</span>
                </div>
            </div>

            <div className="absolute right-6 top-40 flex-col items-end gap-6 opacity-20 pointer-events-none hidden lg:flex">
                <div className="flex flex-col gap-1 items-end">
                    <span className="text-[8px] font-black text-white uppercase tracking-[0.4em]">Identity: BH.STRAT</span>
                    <span className="text-[8px] font-black text-white uppercase tracking-[0.4em]">Role: Venture Architect</span>
                </div>
                <div className="h-px w-32 bg-white/20" />
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 flex flex-col items-center pointer-events-none shrink-0">
                <div className="w-px h-16 bg-gradient-to-b from-white/20 to-transparent overflow-hidden">
                    <motion.div
                        animate={{ y: [0, 64, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="w-full h-1/4 bg-white opacity-40"
                    />
                </div>
            </div>

        </section>
    );
}
