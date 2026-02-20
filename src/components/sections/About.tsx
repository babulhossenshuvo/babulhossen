'use client';

import { motion } from 'framer-motion';
import { Award, Briefcase, Code, Rocket } from 'lucide-react';
import data from '@/data/personal.json';

export default function About() {
    const stats = [
        { label: 'Years Experience', value: data.stats.career.yearsOfExperience, icon: Briefcase, gradient: 'from-primary-500 to-primary-600' },
        { label: 'App Solutions', value: data.stats.career.totalProjects, icon: Code, gradient: 'from-secondary-500 to-secondary-600' },
        { label: 'Happy Clients', value: data.stats.career.happyClients, icon: Award, gradient: 'from-accent-500 to-accent-600' },
        { label: 'Business Ventures', value: '15+', icon: Rocket, gradient: 'from-primary-600 to-secondary-600' },
    ];

    return (
        <section id="about" className="min-h-screen flex flex-col justify-center py-20 bg-transparent overflow-hidden relative">
            {/* Soft Gradient Background Glows */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] right-[10%] w-[600px] h-[600px] rounded-full bg-gradient-to-r from-purple-200/30 to-blue-200/30 blur-[100px]"></div>
                <div className="absolute bottom-[10%] left-[5%] w-[500px] h-[500px] rounded-full bg-gradient-to-r from-cyan-200/25 to-purple-200/25 blur-[90px]"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center max-w-4xl mx-auto mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-display font-black text-white mb-8 tracking-tighter uppercase italic">
                        The <span className="text-primary-400">Strategic</span> Entrepreneur
                    </h2>
                    <p className="text-xl md:text-2xl text-slate-300 leading-relaxed font-light italic">
                        "I don't just provide services; I build <span className="text-white font-bold">Scalable Ventures</span>. With a professional background in <span className="text-secondary-400 font-bold">Entrepreneurship</span>, I approach every digital solution as a strategic business asset. As the <span className="text-accent-400 font-bold">Founder & CEO of Joldisoft Technologies</span>, my mission is to bridge the gap between complex business needs and high-impact app development, ensuring technology drives measurable growth."
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative p-6 bg-gradient-to-br from-white/5 to-transparent rounded-2xl hover:shadow-2xl transition-all duration-300 text-center group border border-white/10 100 hover:border-primary-200 hover:-translate-y-2"
                            >
                                <div className={`w-16 h-16 mx-auto bg-gradient-to-r ${stat.gradient} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                                    <Icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-4xl font-bold text-slate-50 mb-2">
                                    {stat.value}
                                </h3>
                                <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                                    {stat.label}
                                </p>
                                {/* Decorative gradient line */}
                                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.gradient} rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Values Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {data.values.list.map((value, index) => (
                        <motion.div
                            key={value.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                        >
                            <h3 className="text-xl font-bold text-slate-50 mb-3 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500"></span>
                                {value.name}
                            </h3>
                            <p className="text-slate-400 leading-relaxed">
                                {value.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
