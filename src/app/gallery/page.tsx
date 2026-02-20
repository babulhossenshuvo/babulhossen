'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import PageHeader from '@/components/common/PageHeader';
import { X, ZoomIn, Download } from 'lucide-react';

// Gallery images from assets
const galleryImages = [
    { id: 1, src: '/Babul Hossen Shuvo 5.jpg', title: 'Professional Portrait 1', category: 'portraits' },
    { id: 2, src: '/Babul Hossen Shuvo 6.jpg', title: 'Professional Portrait 2', category: 'portraits' },
    { id: 3, src: '/Babul Hossen Shuvo 8.jpg', title: 'Professional Portrait 3', category: 'portraits' },
    { id: 4, src: '/Babul Hossen Shuvo 9.jpg', title: 'Professional Portrait 4', category: 'portraits' },
    { id: 5, src: '/Babul Hossen Shuvo 10.jpg', title: 'Professional Portrait 5', category: 'portraits' },
    { id: 6, src: '/Babul Hossen Shuvo 11.jpg', title: 'Professional Portrait 6', category: 'portraits' },
    { id: 7, src: '/Babul Hossen Shuvo 12.jpg', title: 'Casual Portrait 1', category: 'casual' },
    { id: 8, src: '/Babul Hossen Shuvo 13.jpg', title: 'Casual Portrait 2', category: 'casual' },
    { id: 9, src: '/Babul Hossen Shuvo 14.jpg', title: 'Casual Portrait 3', category: 'casual' },
    { id: 10, src: '/Babul Hossen Shuvo 15.jpg', title: 'Casual Portrait 4', category: 'casual' },
    { id: 11, src: '/Babul Hossen Shuvo 16.jpg', title: 'Event Photo 1', category: 'events' },
    { id: 12, src: '/Babul Hossen Shuvo 17.jpg', title: 'Event Photo 2', category: 'events' },
    { id: 13, src: '/Babul Hossen Shuvo 18.jpg', title: 'Event Photo 3', category: 'events' },
    { id: 14, src: '/Babul Hossen Shuvo 19.jpg', title: 'Event Photo 4', category: 'events' },
    { id: 15, src: '/Babul Hossen Shuvo 20.jpg', title: 'Team Photo 1', category: 'team' },
    { id: 16, src: '/Babul Hossen Shuvo 21.jpg', title: 'Team Photo 2', category: 'team' },
    { id: 17, src: '/Babul Hossen Shuvo 22.jpg', title: 'Team Photo 3', category: 'team' },
    { id: 18, src: '/Babul Hossen Shuvo 23.jpg', title: 'Team Photo 4', category: 'team' },
];

const categories = [
    { id: 'all', name: 'All Photos' },
    { id: 'portraits', name: 'Professional' },
    { id: 'casual', name: 'Casual' },
    { id: 'events', name: 'Events' },
    { id: 'team', name: 'Team' },
];

export default function GalleryPage() {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);

    const filteredImages = selectedCategory === 'all'
        ? galleryImages
        : galleryImages.filter(img => img.category === selectedCategory);

    return (
        <div className="flex flex-col">
            <PageHeader
                title="Photo Gallery"
                subtitle="A visual journey through my professional and personal moments"
                breadcrumbs={[
                    { name: 'Home', href: '/' },
                    { name: 'Gallery', href: '/gallery' }
                ]}
                backgroundGradient="from-pink-600 via-rose-600 to-red-600"
            />

            <section className="py-24 bg-white relative overflow-hidden">
                {/* Soft Gradient Background Glows */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-[20%] right-[10%] w-[600px] h-[600px] rounded-full bg-gradient-to-r from-pink-200/25 to-rose-200/25 blur-[100px]"></div>
                    <div className="absolute bottom-[10%] left-[5%] w-[500px] h-[500px] rounded-full bg-gradient-to-r from-red-200/20 to-pink-200/20 blur-[90px]"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    {/* Category Filter */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-wrap justify-center gap-3 mb-12"
                    >
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setSelectedCategory(category.id)}
                                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${selectedCategory === category.id
                                    ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-lg scale-105'
                                    : 'bg-white text-neutral-700 border-2 border-neutral-200 hover:border-pink-300 hover:scale-105'
                                    }`}
                            >
                                {category.name}
                            </button>
                        ))}
                    </motion.div>

                    {/* Gallery Grid */}
                    <motion.div
                        layout
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                    >
                        <AnimatePresence>
                            {filteredImages.map((image, index) => (
                                <motion.div
                                    key={image.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    transition={{ duration: 0.3, delay: index * 0.05 }}
                                    className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
                                    onClick={() => setSelectedImage(image)}
                                >
                                    <Image
                                        src={image.src}
                                        alt={image.title}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="absolute bottom-0 left-0 right-0 p-4">
                                            <h3 className="text-white font-semibold mb-1">{image.title}</h3>
                                            <div className="flex items-center gap-2">
                                                <ZoomIn className="w-4 h-4 text-white" />
                                                <span className="text-white text-sm">Click to view</span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </section>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button
                            onClick={() => setSelectedImage(null)}
                            className="absolute top-4 right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <motion.div
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.8 }}
                            className="relative max-w-6xl max-h-[90vh] w-full h-full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={selectedImage.src}
                                alt={selectedImage.title}
                                fill
                                className="object-contain"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                                <h3 className="text-white text-2xl font-bold mb-2">{selectedImage.title}</h3>
                                <p className="text-white/80 capitalize">{selectedImage.category}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
