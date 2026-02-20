'use client';

import { motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import data from '@/data/testimonials.json';

export default function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [autoplay, setAutoplay] = useState(true);

    // Auto-advance
    useEffect(() => {
        if (!autoplay) return;
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % data.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [autoplay]);

    const nextTestimonial = () => {
        setAutoplay(false);
        setActiveIndex((prev) => (prev + 1) % data.length);
    };

    const prevTestimonial = () => {
        setAutoplay(false);
        setActiveIndex((prev) => (prev - 1 + data.length) % data.length);
    };

    return (
        <section id="testimonials" className="min-h-screen flex flex-col justify-center py-20 bg-transparent overflow-hidden">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter italic">
                        Strategic <span className="text-primary-400">Collaborations</span>
                    </h2>
                    <p className="text-lg md:text-xl text-neutral-400 font-medium italic">
                        The impact of strategic consulting and technological innovation through the eyes of industry leaders.
                    </p>
                </motion.div>

                <div className="max-w-5xl mx-auto relative">
                    {/* Navigation Buttons (Desktop) */}
                    <button
                        onClick={prevTestimonial}
                        className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 w-12 h-12 bg-transparent rounded-full items-center justify-center text-slate-400 shadow-lg hover:bg-neutral-50 transition-all z-10"
                        aria-label="Previous testimonial"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>

                    <button
                        onClick={nextTestimonial}
                        className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 w-12 h-12 bg-transparent rounded-full items-center justify-center text-slate-400 shadow-lg hover:bg-neutral-50 transition-all z-10"
                        aria-label="Next testimonial"
                    >
                        <ChevronRight className="w-6 h-6" />
                    </button>

                    {/* Testimonial Card */}
                    <div className="relative overflow-hidden min-h-[400px] md:min-h-[350px]">
                        {data.map((item, index) => {
                            const isActive = index === activeIndex;
                            // Calculate offset for animation
                            // let xOffset = 100;
                            // if (isActive) xOffset = 0;
                            // else if (index < activeIndex) xOffset = -100;

                            // Only render active or adjacent for performance if list is huge (not needed for small list)
                            if (!isActive) return null;

                            return (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -50 }}
                                    transition={{ duration: 0.5 }}
                                    className="w-full"
                                >
                                    <div className="bg-transparent rounded-3xl p-8 md:p-12 shadow-xl border border-white/10 100 text-center md:text-left">
                                        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                                            {/* Client Photo */}
                                            <div className="flex-shrink-0 relative">
                                                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-white shadow-md bg-neutral-200 flex items-center justify-center">
                                                    {/* Placeholder since we don't have real images yet */}
                                                    <span className="text-3xl font-bold text-neutral-400">{item.clientName.charAt(0)}</span>
                                                </div>
                                                <div className="absolute -bottom-2 -right-2 bg-primary-600 text-white p-2 rounded-full shadow-lg">
                                                    <Quote className="w-4 h-4 fill-current" />
                                                </div>
                                            </div>

                                            <div className="flex-1">
                                                <div className="flex justify-center md:justify-start gap-1 mb-4 text-yellow-400">
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star key={i} className={`w-5 h-5 ${i < item.rating ? 'fill-current' : 'text-neutral-300'}`} />
                                                    ))}
                                                </div>

                                                <blockquote className="text-xl md:text-2xl font-medium text-slate-200 italic mb-6 leading-relaxed">
                                                    &quot;{item.text}&quot;
                                                </blockquote>

                                                <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-4 pt-6">
                                                    <div className="text-center md:text-left">
                                                        <div className="font-bold text-lg text-slate-50">
                                                            {item.clientName}
                                                        </div>
                                                        <div className="text-slate-500">
                                                            {item.clientRole}, {item.clientCompany}
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-2">
                                                        <span className="text-xs font-semibold px-3 py-1 bg-secondary-50 text-secondary-600 rounded-full border border-secondary-100">
                                                            {item.project}
                                                        </span>
                                                        <span className="text-xs font-medium px-3 py-1 bg-neutral-100 text-slate-500 rounded-full">
                                                            {item.platform}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Indicators */}
                    <div className="flex justify-center gap-2 mt-8">
                        {data.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => {
                                    setAutoplay(false);
                                    setActiveIndex(index);
                                }}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${index === activeIndex ? 'bg-primary-600 w-8' : 'bg-neutral-300 hover:bg-primary-400'}`}
                                aria-label={`Go to testimonial ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
