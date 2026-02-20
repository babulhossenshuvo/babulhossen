'use client';

import { motion } from 'framer-motion';
import { Building2, Users, Rocket, TrendingUp, Award, CheckCircle } from 'lucide-react';

export default function Companies() {
    return (
        <section className="min-h-screen flex flex-col justify-center py-20 bg-transparent relative overflow-hidden">
            {/* Soft Gradient Background Glows */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] left-[10%] w-[600px] h-[600px] rounded-full bg-gradient-to-r from-blue-200/25 to-purple-200/25 blur-[100px]"></div>
                <div className="absolute bottom-[10%] right-[15%] w-[500px] h-[500px] rounded-full bg-gradient-to-r from-cyan-200/20 to-blue-200/20 blur-[90px]"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-50 mb-4">
                        Trusted by Leading Companies
                    </h2>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                        Delivering exceptional results and building long-term partnerships
                    </p>
                </motion.div>

                {/* Featured Company - Joldisoft */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="max-w-5xl mx-auto"
                >
                    <div className="relative bg-gradient-to-br from-white to-primary-50/30 rounded-3xl p-8 md:p-12 shadow-2xl border border-white/10 overflow-hidden">
                        {/* Background Pattern */}
                        <div className="absolute inset-0 opacity-5">
                            <div className="absolute inset-0" style={{
                                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%233b82f6' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                            }}></div>
                        </div>

                        <div className="relative z-10">
                            <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
                                {/* Company Logo/Icon */}
                                <div className="flex-shrink-0">
                                    <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center shadow-2xl transform hover:scale-105 transition-transform">
                                        <Building2 className="w-12 h-12 text-white" />
                                    </div>
                                </div>

                                {/* Company Info */}
                                <div className="flex-1 text-center md:text-left">
                                    <h3 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600 mb-2">
                                        Joldisoft Technologies
                                    </h3>
                                    <p className="text-lg text-slate-400 mb-4">
                                        Full-Stack Developer & Technical Lead
                                    </p>
                                    <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                                        <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                                            2019 - Present
                                        </span>
                                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium flex items-center gap-1">
                                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                            Currently Working
                                        </span>
                                    </div>
                                </div>

                                {/* Stats */}
                                <div className="flex gap-6">
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
                                            150+
                                        </div>
                                        <div className="text-xs text-slate-500 mt-1">Projects</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-secondary-600 to-accent-600">
                                            5+
                                        </div>
                                        <div className="text-xs text-slate-500 mt-1">Years</div>
                                    </div>
                                </div>
                            </div>

                            {/* Key Achievements */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                                <div className="bg-transparent/80 backdrop-blur-sm rounded-xl p-4 border border-white/10 shadow-md hover:shadow-lg transition-shadow">
                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-md">
                                            <Rocket className="w-5 h-5 text-white" />
                                        </div>
                                        <div>
                                            <div className="font-semibold text-slate-50 mb-1">Product Innovation</div>
                                            <div className="text-sm text-slate-400">Led development of 20+ SaaS products</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-transparent/80 backdrop-blur-sm rounded-xl p-4 border border-white/10 shadow-md hover:shadow-lg transition-shadow">
                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-md">
                                            <Users className="w-5 h-5 text-white" />
                                        </div>
                                        <div>
                                            <div className="font-semibold text-slate-50 mb-1">Team Leadership</div>
                                            <div className="text-sm text-slate-400">Managed teams of 10+ developers</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-transparent/80 backdrop-blur-sm rounded-xl p-4 border border-white/10 shadow-md hover:shadow-lg transition-shadow">
                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-md">
                                            <TrendingUp className="w-5 h-5 text-white" />
                                        </div>
                                        <div>
                                            <div className="font-semibold text-slate-50 mb-1">Business Growth</div>
                                            <div className="text-sm text-slate-400">Increased revenue by 300%</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Technologies & Impact */}
                            <div className="flex flex-col md:flex-row gap-6">
                                <div className="flex-1">
                                    <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-3">
                                        Key Technologies
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {['React', 'Node.js', 'Laravel', 'MongoDB', 'AWS', 'Docker'].map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-3 py-1.5 bg-gradient-to-r from-primary-50 to-secondary-50 text-primary-700 rounded-lg text-sm font-medium border border-primary-200 hover:scale-105 transition-transform"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex-1">
                                    <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-3">
                                        Impact Delivered
                                    </h4>
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-sm text-slate-400">
                                            <CheckCircle className="w-4 h-4 text-green-600" />
                                            <span>Reduced deployment time by 70%</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-400">
                                            <CheckCircle className="w-4 h-4 text-green-600" />
                                            <span>Improved app performance by 85%</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-400">
                                            <CheckCircle className="w-4 h-4 text-green-600" />
                                            <span>Scaled systems to 1M+ users</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Additional Trust Indicators */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="mt-12 text-center"
                >
                    <div className="inline-flex items-center gap-6 px-8 py-4 bg-transparent rounded-2xl shadow-lg border border-white/10 200">
                        <div className="flex items-center gap-2">
                            <Award className="w-5 h-5 text-primary-600" />
                            <span className="text-sm font-semibold text-slate-50">Award-Winning Projects</span>
                        </div>
                        <div className="w-px h-6 bg-neutral-300"></div>
                        <div className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                            <span className="text-sm font-semibold text-slate-50">100% On-Time Delivery</span>
                        </div>
                        <div className="w-px h-6 bg-neutral-300"></div>
                        <div className="flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-blue-600" />
                            <span className="text-sm font-semibold text-slate-50">Continuous Innovation</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
