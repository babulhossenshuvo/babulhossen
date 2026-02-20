'use client';

import { motion } from 'framer-motion';
import {
    Car,
    Bike,
    Box,
    Coffee,
    Truck,
    ShoppingBag,
    PlusSquare,
    Wrench,
    MapPin,
    Zap
} from 'lucide-react';

const ventureSolutions = [
    { title: 'Uber Clone', sub: 'Ride Sharing Ecosystem', icon: Car, color: 'text-blue-500' },
    { title: 'Indrive Clone', sub: 'Bid-based Logistics', icon: MapPin, color: 'text-cyan-500' },
    { title: 'Gojek Clone', sub: 'Multi-service Super App', icon: Zap, color: 'text-green-500' },
    { title: 'Carpool Clone', sub: 'Shared Fleet Management', icon: Bike, color: 'text-indigo-500' },
    { title: 'Talabt Clone', sub: 'Next-gen Food Delivery', icon: Coffee, color: 'text-orange-500' },
    { title: 'Foodpanda Clone', sub: 'Q-commerce Infrastructure', icon: ShoppingBag, color: 'text-pink-500' },
    { title: 'DoorDash Clone', sub: 'Global Logistics Engine', icon: Truck, color: 'text-red-500' },
    { title: 'Chaldal Clone', sub: 'Grocery Chain Network', icon: Box, color: 'text-yellow-500' },
    { title: 'Pharmacy Delivery', sub: 'Med-Tech Solutions', icon: PlusSquare, color: 'text-emerald-500' },
    { title: 'Sheba xyz Clone', sub: 'On-demand Service Hub', icon: Wrench, color: 'text-purple-500' },
    { title: 'Handyman Booking', sub: 'Facility Care Systems', icon: Wrench, color: 'text-slate-500' },
];

export default function Services() {
    return (
        <section id="services" className="py-24 bg-neutral-950 relative overflow-hidden">
            <div className="container-custom relative z-10">
                <div className="flex flex-col items-center mb-16 text-center">
                    <span className="text-[10px] font-black text-primary-500 uppercase tracking-[0.5em] mb-4">
                        Strategic Assets
                    </span>
                    <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter leading-none">
                        Venture <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">Ecosystems</span>
                    </h2>
                    <p className="mt-6 text-white/40 text-xs font-bold uppercase tracking-[0.2em]">
                        High-Impact Marketplace clones & Digital Infrastructure
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {ventureSolutions.map((solution, index) => {
                        const Icon = solution.icon;
                        return (
                            <motion.div
                                key={solution.title}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="group relative p-6 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.05] hover:border-primary-500/30 transition-all duration-300 overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                                    <Icon className="w-12 h-12" />
                                </div>

                                <div className={`w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                                    <Icon className={`w-4 h-4 ${solution.color}`} />
                                </div>

                                <h3 className="text-sm font-black text-white uppercase italic tracking-tight mb-1">
                                    {solution.title}
                                </h3>
                                <p className="text-[9px] text-white/30 uppercase font-bold tracking-widest whitespace-nowrap">
                                    {solution.sub}
                                </p>

                                <div className="mt-4 h-[1px] w-0 bg-primary-500 group-hover:w-full transition-all duration-500" />
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
