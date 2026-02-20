'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Github, Linkedin, Facebook, Youtube } from 'lucide-react';

const navigation = [
    { name: 'Home', href: 'home' },
    { name: 'Portfolio', href: 'projects' },
    { name: 'Education', href: 'education' },
    { name: 'Experience', href: 'experience' },
    { name: 'Contact', href: 'contact' },
];

const socialLinks = {
    facebook: 'https://www.facebook.com/babulhossen.me/',
    linkedin: 'https://www.linkedin.com/in/babulhossenshuvo/',
    youtube: 'https://www.youtube.com/@babulhossenshuvo',
    github: 'https://github.com/babulhossenshuvo'
};

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    // Smooth-scroll into the snap container's section
    const scrollToSection = (id: string) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        setMobileMenuOpen(false);
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed w-full z-50 transition-all duration-300 ease-in-out bg-transparent border-transparent py-5`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-12">

                    {/* Logo - Babul Hossen */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link
                            href="/"
                            className="group flex flex-col leading-none tracking-tighter"
                        >
                            <span className="text-xl font-black text-white group-hover:text-primary-500 transition-colors uppercase">
                                Babul Hossen
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Menu - Standard layout */}
                    <div className="hidden md:flex items-center space-x-8">
                        {/* Navigation Links */}
                        <nav className="flex items-center space-x-8">
                            {navigation.map((item) => (
                                <button
                                    key={item.name}
                                    onClick={() => scrollToSection(item.href)}
                                    className="text-white/80 hover:text-white font-medium transition-colors relative group text-sm bg-transparent border-none cursor-pointer"
                                >
                                    {item.name}
                                    <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-primary-400 to-accent-400 group-hover:w-full transition-all duration-300 rounded-full"></span>
                                </button>
                            ))}
                        </nav>

                        <div className="w-px h-6 bg-white/20 mx-2"></div>

                        {/* Social Icons */}
                        <div className="flex items-center gap-5 text-white/70">
                            <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors duration-300 hover:-translate-y-1">
                                <Facebook className="w-4 h-4" />
                            </a>
                            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors duration-300 hover:-translate-y-1">
                                <Linkedin className="w-4 h-4" />
                            </a>
                            <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition-colors duration-300 hover:-translate-y-1">
                                <Youtube className="w-4 h-4" />
                            </a>
                            <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300 hover:-translate-y-1">
                                <Github className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            type="button"
                            className="text-white hover:text-primary-400 transition-colors p-2 rounded-lg backdrop-blur-md"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? (
                                <X className="h-6 w-6" />
                            ) : (
                                <Menu className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/10 absolute w-full left-0 mt-3 shadow-2xl">
                    <div className="px-4 pt-4 pb-6 space-y-2">
                        {navigation.map((item) => (
                            <button
                                key={item.name}
                                onClick={() => scrollToSection(item.href)}
                                className="block w-full text-left px-4 py-3 rounded-xl text-white/90 hover:text-white hover:bg-white/10 font-medium transition-colors bg-transparent border-none cursor-pointer"
                            >
                                {item.name}
                            </button>
                        ))}

                        <div className="flex flex-wrap items-center justify-center gap-6 px-4 py-6 text-white/70 border-t border-white/10 mt-4">
                            <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors p-3 bg-white/5 rounded-full">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors p-3 bg-white/5 rounded-full">
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition-colors p-3 bg-white/5 rounded-full">
                                <Youtube className="w-5 h-5" />
                            </a>
                            <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors p-3 bg-white/5 rounded-full">
                                <Github className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
