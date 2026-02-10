"use client";

import { PenTool, Factory, Wrench, TrendingUp } from "lucide-react";

const services = [
    {
        title: "Tool Design & Development",
        description: "Advanced CAD/CAM design, mold flow analysis, and die simulation to ensure optimal performance before manufacturing.",
        icon: PenTool,
        details: ["CAD/CAM design", "Mold flow analysis", "Die simulation", "Prototype development"],
    },
    {
        title: "Tool & Die Manufacturing",
        description: "State-of-the-art manufacturing using CNC machining, Wire Cut EDM, and high-precision VMC operations.",
        icon: Factory,
        details: ["CNC machining", "VMC operations", "Wire cut EDM", "Surface grinding"],
    },
    {
        title: "Maintenance & Repair",
        description: "Comprehensive maintenance services including tool refurbishment, die sharpening, and preventive care.",
        icon: Wrench,
        details: ["Tool refurbishment", "Die sharpening", "Preventive maintenance"],
    },
    {
        title: "Production Support",
        description: "Full-scale production support from trial runs to small-batch manufacturing and sample validation.",
        icon: TrendingUp,
        details: ["Trial production", "Sample validation", "Small-batch manufacturing"],
    },
];

export default function Services() {
    return (
        <section id="services" className="py-20 bg-slate-900 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5 bg-[linear-gradient(45deg,#ffffff_1px,transparent_1px)] [background-size:30px_30px]"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <span className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-2 block">
                        Our Expertise
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-white font-heading">
                        Services We Offer
                    </h2>
                    <div className="w-20 h-1 bg-blue-600 mx-auto mt-4"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {services.map((service, index) => (
                        <div key={service.title} className="flex flex-col sm:flex-row gap-6 group">
                            <div className="shrink-0">
                                <div className="w-16 h-16 bg-slate-800 rounded-lg flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                                    <service.icon className="h-8 w-8" />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-3 font-heading group-hover:text-blue-400 transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-slate-400 mb-4 leading-relaxed">
                                    {service.description}
                                </p>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    {service.details.map((detail) => (
                                        <li key={detail} className="text-sm text-slate-500 flex items-center">
                                            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                                            {detail}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
