'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, Folder, Sparkles, ArrowUpRight } from 'lucide-react';
import data from '@/data/projects.json';
import Link from 'next/link';

export default function AllProjects() {
    const { featured, additional } = data;

    return (
        <div className="bg-black min-h-screen font-sans selection:bg-white selection:text-black">

            {/* ── Background Layer ── */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-black" />
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
            </div>

            <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 pt-32 pb-24">

                {/* ── HEADER ── */}
                <motion.header
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="mb-24 text-center lg:text-left"
                >
                    <div className="flex items-center justify-center lg:justify-start gap-4 mb-6">
                        <Sparkles className="w-4 h-4 text-white/40" />
                        <span className="text-[10px] text-white/30 font-black uppercase tracking-[0.8em]">Archive Section</span>
                    </div>

                    <h1 className="text-5xl sm:text-7xl lg:text-9xl font-black text-white uppercase italic tracking-tighter leading-[0.8] mb-10">
                        PROJECT <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.4)' }}>VAULT</span>
                    </h1>

                    <p className="text-white/40 text-sm sm:text-lg lg:text-xl font-bold max-w-2xl mx-auto lg:mx-0 leading-relaxed italic [text-shadow:0_4px_20px_rgba(0,0,0,1)]">
                        Strategic overview of high-performance digital ventures, architectural assets, and market-scale systems developed across global ecosystems.
                    </p>
                </motion.header>

                {/* ── FEATURED ARCHIVE ── */}
                <div className="space-y-40 mb-40">
                    {featured.map((project, index) => (
                        <motion.section
                            key={project.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                            className="group flex flex-col lg:flex-row gap-12 lg:gap-20 items-center"
                        >
                            {/* Project Visual Case */}
                            <div className={`w-full lg:w-3/5 relative aspect-video rounded-3xl overflow-hidden bg-[#0a0a0a] border border-white/5 shadow-2xl ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                    <Folder className="w-20 h-20 text-white/5 group-hover:text-white/10 transition-colors duration-700" />
                                </div>

                                {/* Status Label */}
                                <div className="absolute top-6 left-6 z-20 px-4 py-2 bg-white/5 border border-white/10 backdrop-blur-md rounded-full text-[9px] font-black uppercase tracking-widest text-white/40">
                                    {project.category}
                                </div>

                                {/* Bottom Accent */}
                                <div className="absolute bottom-0 inset-x-0 h-1 bg-white/20 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
                            </div>

                            {/* Project Content */}
                            <div className="w-full lg:w-2/5 flex flex-col space-y-6">
                                <div className="flex items-center gap-4 text-white/20 text-[10px] font-black uppercase tracking-[0.4em]">
                                    <span>#{String(index + 1).padStart(2, '0')}</span>
                                    <div className="h-[1px] w-12 bg-white/10" />
                                    <span>{project.date}</span>
                                </div>

                                <h3 className="text-4xl lg:text-6xl font-black text-white italic uppercase tracking-tighter leading-none group-hover:translate-x-2 transition-transform duration-500">
                                    {project.title}
                                </h3>

                                <p className="text-white/50 text-base leading-relaxed font-bold italic">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-x-4 gap-y-2 py-4 border-y border-white/5">
                                    {project.technologies.slice(0, 5).map(tech => (
                                        <span key={tech} className="text-[10px] font-black uppercase tracking-widest text-white/30 hover:text-white/60 transition-colors">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-6 pt-4">
                                    <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-neutral-200 transition-all active:scale-95 shadow-xl"
                                    >
                                        Live Deployment
                                        <ArrowUpRight className="w-4 h-4" />
                                    </a>
                                    {project.githubUrl && (
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-12 h-12 flex items-center justify-center rounded-full border border-white/10 hover:border-white/30 text-white/40 hover:text-white transition-all hover:scale-110"
                                        >
                                            <Github className="w-5 h-5" />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.section>
                    ))}
                </div>

                {/* ── SYSTEM REPOSITORY (GRID) ── */}
                <motion.section
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="pt-24 border-t border-white/5"
                >
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
                        <div>
                            <span className="text-[10px] text-white/20 font-black uppercase tracking-[0.6em] mb-4 block">System Repository</span>
                            <h2 className="text-4xl lg:text-6xl font-black text-white italic uppercase tracking-tighter leading-none">
                                ADDITIONAL <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.4)' }}>ASSETS</span>
                            </h2>
                        </div>
                        <p className="text-white/30 text-xs font-bold max-w-sm">Secondary system components, experimentations, and development tool-kits architecture.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {additional.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="group relative bg-[#080808] border border-white/5 p-10 rounded-3xl hover:border-white/20 transition-all duration-500 hover:-translate-y-2 shadow-2xl"
                            >
                                <div className="flex justify-between items-start mb-10">
                                    <div className="p-3 bg-white/5 border border-white/10 rounded-2xl group-hover:scale-110 transition-transform duration-500">
                                        <Folder className="w-8 h-8 text-white/40" />
                                    </div>
                                    <div className="flex gap-4">
                                        {project.githubUrl && (
                                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-white/20 hover:text-white transition-colors">
                                                <Github className="w-5 h-5" />
                                            </a>
                                        )}
                                        {project.liveUrl && (
                                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-white/20 hover:text-white transition-colors">
                                                <ArrowUpRight className="w-5 h-5" />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter mb-4 group-hover:text-white transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-white/40 text-sm font-bold leading-relaxed mb-8">
                                    {project.shortDescription}
                                </p>

                                <div className="flex flex-wrap gap-x-4 gap-y-2 mt-auto">
                                    {project.technologies.slice(0, 3).map(tech => (
                                        <span key={tech} className="text-[9px] font-black uppercase tracking-widest text-white/20">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* ── FOOTER LINK ── */}
                <div className="mt-40 text-center">
                    <Link href="/" className="inline-flex flex-col items-center group">
                        <span className="text-[10px] text-white/20 font-black uppercase tracking-[0.6em] mb-4">Back to Ecosystem</span>
                        <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                            <ArrowUpRight className="w-8 h-8 -rotate-180 group-hover:rotate-0 transition-transform duration-500" />
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
}
