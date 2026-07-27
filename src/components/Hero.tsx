"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative h-screen min-h-[600px] flex items-center justify-center bg-slate-900 text-white overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/Gemini_Generated_Image_li8pnli8pnli8pnl (1)_converted.webp"
                    alt="Precision Engineering Factory"
                    fill
                    className="object-cover opacity-40"
                    priority
                />
                <div className="absolute inset-0 bg-slate-900/80 mix-blend-multiply"></div>
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff33_1px,transparent_1px)] [background-size:20px_20px]"></div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-blue-600/20 text-blue-400 text-sm font-semibold tracking-wider mb-6 border border-blue-500/30 uppercase">
                        World-Class Precision Engineering
                    </span>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 font-heading text-slate-100">
                        High-Precision <span className="text-blue-500">Tools & Die</span> <br className="hidden md:block" />
                        Manufacturing
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed drop-shadow-md">
                        Delivering world-class dies, moulds, press tools, jigs, and fixtures with uncompromising accuracy and durability. Trusted by global industries for over 15 years.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/products"
                            className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white font-bold rounded-sm hover:bg-blue-700 transition-all uppercase tracking-wide shadow-lg hover:shadow-blue-500/25 flex items-center justify-center gap-2"
                        >
                            Explore Products <ArrowRight className="h-5 w-5" />
                        </Link>
                        <Link
                            href="/contact"
                            className="w-full sm:w-auto px-8 py-4 bg-transparent border border-slate-600 text-slate-300 font-bold rounded-sm hover:bg-slate-800 hover:text-white transition-all uppercase tracking-wide hover:border-slate-500 flex items-center justify-center"
                        >
                            Get a Quote
                        </Link>
                    </div>
                </motion.div>

                {/* Industry Trust Badges */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="mt-16 pt-8 border-t border-slate-800/50"
                >
                    <p className="text-sm text-slate-500 uppercase tracking-widest mb-6">Trusted by Industries</p>
                    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 md:gap-x-12 text-slate-400 font-semibold uppercase text-xs md:text-base">
                        <span>Automotive</span>
                        <span className="hidden md:inline text-slate-700">•</span>
                        <span>Electrical</span>
                        <span className="hidden md:inline text-slate-700">•</span>
                        <span>Aerospace</span>
                        <span className="hidden md:inline text-slate-700">•</span>
                        <span>Consumer Goods</span>
                        <span className="hidden md:inline text-slate-700">•</span>
                        <span>Heavy Machinery</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
