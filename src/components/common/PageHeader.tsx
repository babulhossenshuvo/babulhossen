'use client';

import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    breadcrumbs?: { name: string; href: string }[];
    backgroundImage?: string;
    backgroundVideo?: string;
    backgroundGradient?: string;
}

export default function PageHeader({
    title,
    subtitle,
    breadcrumbs,
    backgroundImage,
    backgroundVideo,
    backgroundGradient = 'from-blue-600 via-purple-600 to-cyan-600'
}: PageHeaderProps) {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({
                x: e.clientX,
                y: e.clientY
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="relative h-[450px] flex items-center justify-center overflow-hidden">
            {/* Background Layer */}
            {backgroundVideo ? (
                <div className="absolute inset-0 overflow-hidden">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        src={backgroundVideo}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80"></div>
                </div>
            ) : backgroundImage ? (
                <>
                    <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 transition-transform duration-[20s] ease-linear hover:scale-110"
                        style={{ backgroundImage: `url('${backgroundImage}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-purple-900/80 to-black/80 backdrop-blur-[1px]"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/10"></div>
                </>
            ) : (
                <div className={`absolute inset-0 bg-gradient-to-br ${backgroundGradient}`}></div>
            )}

            {/* Realistic Light Effects */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {/* Moving Light Source following mouse */}
                <div
                    className="absolute w-[600px] h-[600px] bg-white/10 rounded-full blur-[100px] transition-transform duration-200 ease-out"
                    style={{
                        left: mousePosition.x - 300,
                        top: mousePosition.y - 300,
                    }}
                />

                {/* Ambient Glows */}
                <motion.div
                    animate={{
                        opacity: [0.3, 0.6, 0.3],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[120px] mix-blend-screen"
                />
                <motion.div
                    animate={{
                        opacity: [0.3, 0.5, 0.3],
                        scale: [1.2, 1, 1.2],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px] mix-blend-screen"
                />
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 z-10 relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center"
                >
                    {/* Breadcrumbs */}
                    {breadcrumbs && breadcrumbs.length > 0 && (
                        <nav className="flex items-center justify-center gap-2 mb-6">
                            {breadcrumbs.map((crumb, index) => (
                                <div key={crumb.name} className="flex items-center gap-2">
                                    <Link
                                        href={crumb.href}
                                        className="text-white/70 hover:text-white text-sm font-medium transition-colors uppercase tracking-wider"
                                    >
                                        {crumb.name}
                                    </Link>
                                    {index < breadcrumbs.length - 1 && (
                                        <span className="text-white/40">/</span>
                                    )}
                                </div>
                            ))}
                        </nav>
                    )}

                    {/* Title with Glow Effect */}
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 tracking-tight drop-shadow-2xl">
                        {title}
                    </h1>

                    {/* Subtitle */}
                    {subtitle && (
                        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">
                            {subtitle}
                        </p>
                    )}

                    {/* Decorative Line */}
                    <motion.div
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: '80px', opacity: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-1 bg-gradient-to-r from-transparent via-white to-transparent mx-auto mt-8 rounded-full"
                    />
                </motion.div>
            </div>
        </div>
    );
}
