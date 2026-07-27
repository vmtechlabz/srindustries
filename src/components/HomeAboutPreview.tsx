"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function HomeAboutPreview() {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    
                    {/* Visual / Image */}
                    <div className="w-full lg:w-1/2 relative min-h-[400px]">
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="absolute inset-0 rounded-lg bg-slate-200 overflow-hidden shadow-2xl"
                        >
                            <Image
                                src="/Gemini_Generated_Image_li8pnli8pnli8pnl (4)_converted.webp"
                                alt="Engineering Facility"
                                fill
                                className="object-cover"
                            />
                        </motion.div>
                        {/* Decorative Elements */}
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-600 rounded-lg -z-10"></div>
                        <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-blue-600 rounded-lg -z-10"></div>
                    </div>

                    {/* Text Content */}
                    <div className="lg:w-1/2">
                        <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-2 block">
                            About SR Industries
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 font-heading">
                            Precision Engineering Since 2010
                        </h2>
                        <p className="text-slate-600 text-lg leading-relaxed mb-6">
                            We are a premier Tools & Die Manufacturing Company, specializing in high-performance dies, precision components, and custom engineering solutions.
                        </p>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            Our facility is equipped with state-of-the-art CNC, VMC, and EDM machinery to ensure absolute dimensional accuracy. We deliver durable, high-performance tooling that enhances production efficiency for global industries.
                        </p>

                        <div className="flex items-center gap-6">
                            <div className="flex flex-col">
                                <span className="text-4xl font-bold text-blue-600 font-heading">15+</span>
                                <span className="text-sm font-bold text-slate-500 uppercase tracking-wider mt-1">Years Exp.</span>
                            </div>
                            <div className="w-px h-12 bg-slate-200"></div>
                            <div className="flex flex-col">
                                <span className="text-4xl font-bold text-blue-600 font-heading">ISO</span>
                                <span className="text-sm font-bold text-slate-500 uppercase tracking-wider mt-1">Certified</span>
                            </div>
                        </div>

                        <div className="mt-10">
                            <Link 
                                href="/about" 
                                className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 text-white font-bold rounded-sm hover:bg-slate-800 transition-all uppercase tracking-wide shadow-lg"
                            >
                                Learn More About Us <ArrowRight className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
