'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export default function Thoughts() {
    return (
        <section id="thoughts" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black font-sans">

            {/* CINEMATIC VIDEO BACKGROUND */}
            <div className="absolute inset-0 z-0">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    src="/thought.mp4"
                    className="w-full h-full object-cover opacity-60 grayscale-[0.2] contrast-125"
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#000000_85%)] opacity-90" />
                <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black to-transparent" />
            </div>

            {/* FLOATING ORBITAL FRAME */}
            <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden flex items-center justify-center">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
                    className="w-[80vh] h-[80vh] border border-white/[0.03] rounded-full"
                />
                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
                    className="absolute w-[120vh] h-[120vh] border border-dashed border-white/[0.02] rounded-full"
                />
            </div>

            <div className="relative z-20 w-full max-w-5xl mx-auto px-6 flex flex-col items-center">

                {/* HUD Header */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center gap-4 mb-10 lg:mb-16"
                >
                    <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                    <span className="text-[9px] lg:text-[12px] font-black text-white/30 uppercase tracking-[1em] italic text-center leading-none">
                        Foundation of Abundance
                    </span>
                </motion.div>

                {/* CENTRAL WISDOM (Adaptive Scaling) */}
                <div className="flex flex-col items-center text-center space-y-8 lg:space-y-12">

                    {/* Arabic Centerpiece */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-3xl sm:text-5xl lg:text-7xl font-arabic text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]" dir="rtl">
                            لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ
                        </h3>
                    </motion.div>

                    {/* Main Translation */}
                    <div className="space-y-4 lg:space-y-6">
                        <motion.h2
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="text-xl sm:text-4xl lg:text-5xl font-black text-white italic uppercase tracking-tighter leading-none"
                        >
                            "If you are grateful, <br className="hidden lg:block" /> I will surely increase you."
                        </motion.h2>

                        <div className="flex items-center justify-center gap-4">
                            <div className="h-px w-8 bg-white/20" />
                            <span className="text-[10px] lg:text-[14px] font-black text-white/40 uppercase tracking-[0.6em] italic leading-none whitespace-nowrap">
                                Surah Ibrahim, 14:7
                            </span>
                            <div className="h-px w-8 bg-white/20" />
                        </div>
                    </div>

                    {/* Secondary Insights (Smart Fit) */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 pt-8 lg:pt-14 border-t border-white/5 w-full">
                        <motion.p
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 0.6, x: 0 }}
                            viewport={{ once: true }}
                            className="text-sm sm:text-xl lg:text-2xl text-white font-bold tracking-tight italic text-center lg:text-right lg:pr-10 lg:border-r border-white/10 leading-tight"
                        >
                            যদি তোমরা কৃতজ্ঞতা প্রকাশ করো, তবে আমি অবশ্যই তোমাদের বাড়িয়ে দেব।
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, x: 10 }}
                            whileInView={{ opacity: 0.4, x: 0 }}
                            viewport={{ once: true }}
                            className="text-center lg:text-left lg:pl-4"
                        >
                            <p className="text-[10px] lg:text-[14px] text-white font-medium italic leading-relaxed">
                                "লাভ আমাকে বিনয়ী করে, আর লোকসান আমাকে অভিজ্ঞ করে—‘আলহামদুলিল্লাহ’ ! রিযিকের মালিক আল্লাহ ; তিনি একটি দরজা বন্ধ করলে আরও দশটি বড় দুয়ার খুলে দেন।"
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* CINEMATIC HUD FOOTER */}
            <footer className="absolute bottom-8 lg:bottom-12 w-full px-10 lg:px-24 flex justify-between items-end opacity-20 pointer-events-none">
                <div className="flex flex-col">
                    <span className="text-[8px] lg:text-[10px] font-black text-white uppercase tracking-[0.8em] italic leading-none">Established.Wisdom</span>
                    <span className="text-xl lg:text-2xl font-black text-white italic tracking-tighter mt-1">IHSAAN.</span>
                </div>

                <div className="flex flex-col items-end">
                    <span className="text-[8px] lg:text-[9px] font-black text-white uppercase tracking-[0.4em] italic mb-1">Core.Frequency</span>
                    <div className="flex gap-1 h-3 lg:h-4 items-end">
                        {[4, 12, 8, 16, 4, 10, 6, 12, 4, 14, 8, 12].map((h, i) => (
                            <div key={i} className="w-[1.5px] lg:w-[2px] bg-white opacity-40" style={{ height: `${h}px` }} />
                        ))}
                    </div>
                </div>
            </footer>
        </section>
    );
}
