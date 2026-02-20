'use client';

import { motion } from 'framer-motion';
import {
    Mail, MapPin, ArrowUpRight,
    Linkedin, Github, Youtube, Facebook,
    MessageSquare, Sparkles, ShieldCheck
} from 'lucide-react';
import Image from 'next/image';

const PersonalData = {
    name: "Babul Hossen Shuvo",
    email: 'babulhossenshuvo@gmail.com',
    whatsapp: '+880 1858-404743',
    location: 'Dhaka, Bangladesh',
    socials: [
        { icon: Linkedin, href: 'https://linkedin.com/in/babul-hossen-shuvo', label: 'LinkedIn' },
        { icon: Github, href: 'https://github.com/babul-hossen-shuvo', label: 'GitHub' },
        { icon: Youtube, href: 'https://youtube.com/@babulhossen', label: 'YouTube' },
        { icon: Facebook, href: 'https://facebook.com/babul.hossen.shuvo', label: 'Facebook' },
    ]
};

export default function Contact() {
    const year = new Date().getFullYear();

    return (
        <section id="contact" className="relative w-full h-screen bg-black overflow-hidden flex flex-col font-sans">

            {/* ── Background Architecture ── */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black" />
                <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-white/[0.02] rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-white/[0.01] rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
            </div>

            <div className="relative z-10 flex flex-col h-full w-full max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 pt-20 pb-6 lg:pt-36 lg:pb-12">

                {/* ── HEADER (Adaptive Size) ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-6 lg:mb-16 shrink-0"
                >
                    <div className="flex items-center gap-2 mb-2 lg:mb-4">
                        <Sparkles className="w-3.5 h-3.5 text-white/30" />
                        <span className="text-[8px] sm:text-[10px] text-white/20 font-black uppercase tracking-[0.6em]">Encrypted Connection</span>
                    </div>
                    <h2 className="text-3xl sm:text-6xl lg:text-7xl xl:text-8xl font-black text-white italic uppercase tracking-tighter leading-[0.85]">
                        ESTABLISH <span className="text-transparent" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.3)' }}>CONTACT</span>
                    </h2>
                </motion.div>

                {/* ── CONTENT GRID (Fixed Height Behavior) ── */}
                <div className="flex-grow flex flex-col lg:grid lg:grid-cols-12 gap-6 lg:gap-16 min-h-0">

                    {/* LEFT: Portrait (Smart Shrink) */}
                    <div className="lg:col-span-5 flex flex-col min-h-0 h-[30%] lg:h-full">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative group rounded-[2rem] lg:rounded-[3rem] overflow-hidden border border-white/5 bg-white/[0.02] flex-grow"
                        >
                            <Image
                                src="/Babul Hossen Shuvo 12.jpg"
                                alt="Babul Hossen"
                                fill
                                className="object-cover grayscale opacity-50 group-hover:opacity-70 transition-all duration-1000"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                            <div className="absolute bottom-4 left-4 right-4 lg:bottom-10 lg:left-10 lg:right-10">
                                <h3 className="text-lg lg:text-3xl font-black text-white italic uppercase tracking-tighter leading-none mb-1 lg:mb-3">
                                    {PersonalData.name}
                                </h3>
                                <div className="flex items-center gap-2 text-white/40">
                                    <ShieldCheck className="w-3 h-3 lg:w-4 lg:h-4" />
                                    <span className="text-[7px] lg:text-[10px] font-black uppercase tracking-[0.4em]">Strategic Architect</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* RIGHT: Channels (Compressed for Mobile) */}
                    <div className="lg:col-span-7 flex flex-col justify-between min-h-0 lg:h-full">

                        <div className="space-y-3 lg:space-y-4">
                            <div className="text-[8px] lg:text-[9px] text-white/20 font-black uppercase tracking-[0.5em] mb-2 lg:mb-6">Direct Interfaces</div>

                            {[
                                { label: 'Official Mail', val: PersonalData.email, icon: Mail, href: `mailto:${PersonalData.email}` },
                                { label: 'Secure Line', val: PersonalData.whatsapp, icon: MessageSquare, href: `https://wa.me/${PersonalData.whatsapp.replace(/\D/g, '')}` },
                                { label: 'Location', val: PersonalData.location, icon: MapPin, href: '#' }
                            ].map((item, i) => (
                                <motion.a
                                    key={i}
                                    href={item.href}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 * i }}
                                    className="group flex items-center justify-between p-4 sm:p-5 lg:p-8 rounded-2xl lg:rounded-[2.5rem] border border-white/5 bg-white/[0.02] hover:bg-white/5 transition-all duration-500"
                                >
                                    <div className="flex items-center gap-4 lg:gap-7">
                                        <div className="p-2.5 lg:p-4 rounded-xl bg-white/5 border border-white/5 group-hover:scale-110 transition-all">
                                            <item.icon className="w-4 h-4 lg:w-5 lg:h-5 text-white/30 group-hover:text-white" />
                                        </div>
                                        <div>
                                            <div className="text-[7px] lg:text-[9px] text-white/10 font-black uppercase tracking-[0.4em] mb-0.5">{item.label}</div>
                                            <div className="text-[10px] sm:text-sm lg:text-lg font-black text-white/60 group-hover:text-white tracking-tight leading-none">
                                                {item.val}
                                            </div>
                                        </div>
                                    </div>
                                    <ArrowUpRight className="w-3.5 h-3.5 lg:w-5 lg:h-5 text-white/5 group-hover:text-white transition-all group-hover:translate-x-1 lg:group-hover:-translate-y-1" />
                                </motion.a>
                            ))}
                        </div>

                        {/* Social Signals & Global Alignment */}
                        <div className="mt-4 lg:mt-auto">
                            <div className="text-[8px] lg:text-[9px] text-white/20 font-black uppercase tracking-[0.5em] mb-3 lg:mb-6">Global Signal</div>
                            <div className="flex flex-wrap gap-2 lg:gap-4">
                                {PersonalData.socials.map((social, i) => (
                                    <motion.a
                                        key={i}
                                        href={social.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        whileHover={{ y: -3, scale: 1.05 }}
                                        className="flex items-center gap-2 lg:gap-4 px-4 py-2.5 lg:px-6 lg:py-4 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/5 group transition-all"
                                    >
                                        <social.icon className="w-3 h-3 lg:w-4 lg:h-4 text-white/20 group-hover:text-white" />
                                        <span className="text-[7px] lg:text-[10px] font-black text-white/30 group-hover:text-white uppercase tracking-widest leading-none">{social.label}</span>
                                    </motion.a>
                                ))}
                            </div>
                        </div>

                        {/* FOOTER Persistent Sign-off */}
                        <div className="mt-6 lg:mt-12 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="text-[7px] lg:text-[9px] text-white/10 font-black uppercase tracking-[0.4em] text-center sm:text-left leading-none">
                                © {year} {PersonalData.name} · <span className="text-white/20 italic">Venture Scale Identity</span>
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.01]">
                                <div className="w-1 h-1 lg:w-1.5 lg:h-1.5 rounded-full bg-white opacity-20 animate-pulse" />
                                <span className="text-[6px] lg:text-[8px] text-white/20 font-black uppercase tracking-widest leading-none">Dhaka Time Localized</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
