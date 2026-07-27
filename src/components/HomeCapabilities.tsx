"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Wrench, Package, Settings, MonitorPlay } from "lucide-react";
import { motion } from "framer-motion";

const capabilities = [
    {
        title: "Press Tools",
        description: "High-precision press tools designed for longevity and accuracy in high-volume production environments.",
        icon: Wrench,
    },
    {
        title: "Injection Moulds",
        description: "Custom injection moulds tailored for complex plastic components with perfect surface finishes.",
        icon: Package,
    },
    {
        title: "Precision Components",
        description: "CNC machined parts with tight tolerances for automotive and aerospace applications.",
        icon: Settings,
    },
    {
        title: "Jigs & Fixtures",
        description: "Robust checking fixtures and machining jigs to streamline your manufacturing process.",
        icon: MonitorPlay,
    },
];

export default function HomeCapabilities() {
    return (
        <section className="py-20 bg-slate-50 border-t border-slate-100">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="text-center mb-16">
                    <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-2 block">
                        Our Expertise
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 font-heading mb-4">
                        Core Capabilities
                    </h2>
                    <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center mb-20">
                    <div className="order-2 lg:order-1 relative min-h-[300px] md:min-h-[400px]">
                        <div className="absolute inset-0 rounded-lg overflow-hidden shadow-2xl">
                            <Image
                                src="/Gemini_Generated_Image_li8pnli8pnli8pnl (5)_converted.webp"
                                alt="CNC Machining"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                    <div className="order-1 lg:order-2">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {capabilities.map((item, index) => {
                                const Icon = item.icon;
                                return (
                                    <motion.div 
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1, duration: 0.5 }}
                                    >
                                        <div className="w-12 h-12 bg-white rounded-lg shadow-sm border border-slate-100 flex items-center justify-center text-blue-600 mb-4">
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-2 font-heading">{item.title}</h3>
                                        <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
                                    </motion.div>
                                );
                            })}
                        </div>
                        <div className="mt-10">
                            <Link 
                                href="/products" 
                                className="inline-flex items-center gap-2 text-blue-600 font-bold hover:text-blue-800 transition-colors uppercase tracking-wide text-sm"
                            >
                                View All Products <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
