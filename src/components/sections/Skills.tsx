'use client';

import { motion } from 'framer-motion';
import data from '@/data/personal.json';

const SkillBar = ({ name, level }: { name: string, level: string }) => {
    // Convert level string to approximate percentage for visualization (placeholder logic)
    let percentage = 70;
    if (level.includes('Expert')) percentage = 95;
    else if (level.includes('Advanced')) percentage = 85;
    else if (level.includes('Intermediate')) percentage = 75;
    else percentage = 60;

    return (
        <div className="mb-4">
            <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-slate-300 dark:text-neutral-300">{name}</span>
                <span className="text-sm font-medium text-slate-500 dark:text-neutral-400">{level}</span>
            </div>
            <div className="w-full bg-neutral-200 rounded-full h-2.5 dark:bg-neutral-700">
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="bg-primary-600 h-2.5 rounded-full"
                ></motion.div>
            </div>
        </div>
    );
};

const SkillTag = ({ name }: { name: string }) => (
    <span className="inline-block bg-transparent dark:bg-neutral-900 border border-white/10 200 dark:border-white/10 700 rounded-full px-4 py-2 text-sm font-medium text-slate-300 dark:text-neutral-300 hover:border-primary-500 hover:text-primary-600 transition-colors cursor-default shadow-sm">
        {name}
    </span>
);

export default function Skills() {
    const { skills } = data;

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <section id="skills" className="min-h-screen flex flex-col justify-center py-20 bg-neutral-50 dark:bg-neutral-800">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter italic">
                        Strategic <span className="text-primary-400">Tech Stack</span>
                    </h2>
                    <p className="text-lg md:text-xl text-neutral-400 font-medium italic">
                        A curated toolkit designed to bridge entrepreneurial vision with high-performance digital execution.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                    {/* Main Technologies */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-neutral-900/50 backdrop-blur-xl p-8 rounded-3xl border border-white/5 hover:border-primary-500/30 transition-all"
                    >
                        <h3 className="text-xl font-black text-white mb-8 uppercase tracking-widest flex items-center gap-4 italic">
                            <div className="w-1.5 h-6 bg-primary-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                            User Ecosystem
                        </h3>
                        <div className="space-y-6">
                            {skills.frontend.frameworks.map((fw) => (
                                <SkillBar key={fw.name} name={fw.name} level={fw.level} />
                            ))}
                        </div>
                        <div className="mt-10 flex flex-wrap gap-3">
                            {skills.frontend.styling.map(style => <SkillTag key={style} name={style} />)}
                            {skills.frontend.stateManagement.map(sm => <SkillTag key={sm} name={sm} />)}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-neutral-900/50 backdrop-blur-xl p-8 rounded-3xl border border-white/5 hover:border-secondary-500/30 transition-all"
                    >
                        <h3 className="text-xl font-black text-white mb-8 uppercase tracking-widest flex items-center gap-4 italic">
                            <div className="w-1.5 h-6 bg-secondary-500 rounded-full shadow-[0_0_15px_rgba(244,63,94,0.5)]" />
                            Backend Engine
                        </h3>
                        <div className="space-y-6">
                            {skills.backend.databases.slice(0, 3).map((db) => (
                                <SkillBar key={db.name} name={db.name} level={db.level} />
                            ))}
                        </div>
                        <div className="mt-10 flex flex-wrap gap-3">
                            {skills.backend.runtime.map(rt => <SkillTag key={rt} name={rt} />)}
                            {skills.backend.apis.map(api => <SkillTag key={api} name={api} />)}
                            {skills.backend.authentication.map(auth => <SkillTag key={auth} name={auth} />)}
                        </div>
                    </motion.div>
                </div>

                {/* Other Categories */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {['Cloud & DevOps', 'Tools', 'Specialized', 'Programming'].map((category, idx) => {
                        // Mapping logic to find correct data
                        let items: string[] = [];
                        // let iconColor = "bg-neutral-200";

                        if (category === 'Cloud & DevOps') {
                            items = [...skills.cloud.cloudPlatforms.map(cloud => cloud.name), ...skills.cloud.devOps];
                            // iconColor = "bg-blue-200 text-blue-800";
                        } else if (category === 'Tools') {
                            items = [...skills.tools.design.slice(0, 3), ...skills.tools.testing.slice(0, 3)];
                            // iconColor = "bg-green-200 text-green-800";
                        } else if (category === 'Specialized') {
                            items = [...skills.specialized.seo.slice(0, 3), ...skills.specialized.ecommerce.slice(0, 2)];
                            // iconColor = "bg-purple-200 text-purple-800";
                        } else { // Programming
                            items = [...skills.programmingLanguages.expert, ...skills.programmingLanguages.proficient];
                            // iconColor = "bg-orange-200 text-orange-800";
                        }

                        return (
                            <motion.div key={idx} variants={item} className="bg-transparent dark:bg-neutral-900 p-6 rounded-xl border border-white/10 100 dark:border-white/10 800 hover:shadow-md transition-shadow">
                                <h4 className="font-bold text-lg mb-4 text-slate-50 dark:text-white">{category}</h4>
                                <div className="flex flex-wrap gap-2">
                                    {items.slice(0, 8).map(skill => (
                                        <span key={skill} className="text-xs font-medium px-2.5 py-1 rounded bg-neutral-100 dark:bg-neutral-800 text-slate-400 dark:text-neutral-400">
                                            {skill}
                                        </span>
                                    ))}
                                    {items.length > 8 && (
                                        <span className="text-xs font-medium px-2.5 py-1 rounded bg-neutral-100 dark:bg-neutral-800 text-slate-500">
                                            +{items.length - 8} more
                                        </span>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
