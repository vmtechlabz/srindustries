"use client";

import Image from "next/image";
import { MoveRight, Map, Factory, PenTool, LayoutTemplate } from "lucide-react";
import { motion } from "framer-motion";

const areas = [
    {
        title: "Built-up Machine Shop",
        sqft: "22,000 Sq. Ft.",
        description: "Primary machining zone for CNC Milling, VMC, and multi-axis operations.",
        icon: Factory
    },
    {
        title: "Design, QC & Admin",
        sqft: "7,000 Sq. Ft.",
        description: "Dedicated block for CAD/CAM engineering, Quality Control, and Management.",
        icon: PenTool
    },
    {
        title: "Material & Storage",
        sqft: "5,000 Sq. Ft.",
        description: "Organized raw material storage, heavy sawing area, and finished goods.",
        icon: LayoutTemplate
    }
];

export default function HomeExpansion() {
    return (
        <section className="py-24 bg-white overflow-hidden border-t border-slate-100">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    
                    {/* Visual / Image Grid */}
                    <div className="lg:w-1/2 relative h-[500px] w-full hidden md:block">
                        {/* Main Image */}
                        <motion.div 
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="absolute top-0 left-0 w-3/4 h-[400px] rounded-lg overflow-hidden shadow-2xl z-10 border-4 border-white"
                        >
                            <Image
                                src="/Gemini_Generated_Image_li8pnli8pnli8pnl (6)_converted.webp"
                                alt="Expansion Blueprint"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-blue-900/20 mix-blend-multiply"></div>
                        </motion.div>
                        
                        {/* Overlapping Image */}
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.3 }}
                            className="absolute bottom-0 right-0 w-3/5 h-[300px] rounded-lg overflow-hidden shadow-2xl z-20 border-4 border-white"
                        >
                            <Image
                                src="/Gemini_Generated_Image_li8pnli8pnli8pnl (8)_converted.webp"
                                alt="New Mega Facility Rendering"
                                fill
                                className="object-cover"
                            />
                        </motion.div>
                        
                        {/* Decorative Badge */}
                        <div className="absolute top-10 right-10 z-30 bg-blue-600 text-white p-4 rounded-full shadow-xl animate-pulse">
                            <span className="block text-center font-bold font-heading text-lg leading-tight">1 ACRE</span>
                            <span className="block text-center text-xs uppercase tracking-widest">Facility</span>
                        </div>
                    </div>
                    
                    {/* Mobile Image Fallback */}
                    <div className="w-full h-[300px] relative rounded-lg overflow-hidden shadow-xl md:hidden">
                         <Image
                            src="/Gemini_Generated_Image_li8pnli8pnli8pnl (8)_converted.webp"
                            alt="New Mega Facility Rendering"
                            fill
                            className="object-cover"
                        />
                    </div>

                    {/* Text Content */}
                    <div className="lg:w-1/2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-green-600 font-bold rounded-full text-xs tracking-widest uppercase mb-4 border border-green-200">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            Expansion Project
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 font-heading">
                            Future-Ready: Our Upcoming <span className="text-blue-600">Mega Facility</span>
                        </h2>
                        <p className="text-slate-600 text-lg leading-relaxed mb-8">
                            To meet the growing demands of our global partners, we are aggressively expanding into a massive <strong>43,560 Sq. Ft. (1-Acre)</strong> high-precision commercial tool room facility.
                        </p>

                        {/* Space Allocation */}
                        <div className="space-y-6 mb-10">
                            {areas.map((area, idx) => {
                                const Icon = area.icon;
                                return (
                                    <div key={idx} className="flex items-start">
                                        <div className="flex items-center justify-center w-10 h-10 rounded-md bg-slate-100 text-blue-600 shrink-0 mt-1">
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        <div className="ml-4">
                                            <h4 className="text-lg font-bold text-slate-900 flex items-center gap-3">
                                                {area.title} 
                                                <span className="text-sm font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-sm">
                                                    {area.sqft}
                                                </span>
                                            </h4>
                                            <p className="text-slate-600 text-sm mt-1">{area.description}</p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        {/* Workflow */}
                        <div className="p-6 bg-slate-50 border border-slate-100 rounded-lg">
                            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                                <Map className="w-4 h-4 text-blue-600" /> Unidirectional Workflow
                            </h4>
                            <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-600">
                                <span className="px-3 py-1 bg-white border border-slate-200 rounded-md shadow-sm">Raw Material</span>
                                <MoveRight className="w-4 h-4 text-slate-400" />
                                <span className="px-3 py-1 bg-white border border-slate-200 rounded-md shadow-sm">Machining</span>
                                <MoveRight className="w-4 h-4 text-slate-400" />
                                <span className="px-3 py-1 bg-white border border-slate-200 rounded-md shadow-sm">Assembly</span>
                                <MoveRight className="w-4 h-4 text-slate-400" />
                                <span className="px-3 py-1 bg-white border border-slate-200 rounded-md shadow-sm">QC</span>
                                <MoveRight className="w-4 h-4 text-slate-400" />
                                <span className="px-3 py-1 bg-blue-50 border border-blue-200 text-blue-700 rounded-md shadow-sm">Dispatch</span>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}
