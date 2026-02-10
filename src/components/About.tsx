"use client";

import { CheckCircle, Zap, Shield, Clock, Users, Ruler } from "lucide-react";
import { motion } from "framer-motion";

const features = [
    {
        name: "Precision Engineering",
        description: "High-precision CNC machining for absolute dimensional accuracy.",
        icon: Ruler,
    },
    {
        name: "End-to-End Solutions",
        description: "From design to manufacturing, we handle the entire lifecycle.",
        icon: Zap,
    },
    {
        name: "Rapid Prototyping",
        description: "Fast turnaround times for prototypes and custom solutions.",
        icon: Clock,
    },
    {
        name: "Quality Assurance",
        description: "Strict quality control with industry-grade materials.",
        icon: Shield,
    },
];

export default function About() {
    return (
        <section id="about" className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* Text Content */}
                    <div className="lg:w-1/2">
                        <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-2 block">
                            About Us
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 font-heading">
                            Engineering Excellence Since <span className="text-blue-600">20+ Years</span>
                        </h2>
                        <p className="text-slate-600 text-lg leading-relaxed mb-6">
                            We are a leading Tools & Die Manufacturing Company, specializing in high-performance dies, precision components, and custom engineering solutions.
                        </p>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            Our facility is equipped with the latest CNC machines, EDM, VMC, turning centers, and inspection systems to ensure absolute dimensional accuracy. We are committed to delivering durable, high-performance dies that enhance our clients’ production efficiency.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {features.map((feature) => (
                                <div key={feature.name} className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <CheckCircle className="h-6 w-6 text-blue-600" aria-hidden="true" />
                                    </div>
                                    <p className="ml-3 text-base font-medium text-slate-900">{feature.name}</p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10 p-6 bg-slate-50 border-l-4 border-blue-600 rounded-r-md">
                            <h3 className="text-lg font-bold text-slate-900 mb-2 font-heading">Our Mission</h3>
                            <p className="text-slate-600">
                                To deliver durable, high-performance dies and precision tools that enhance our clients’ production efficiency.
                            </p>
                        </div>
                    </div>

                    {/* Visual / Image Placeholder */}
                    <div className="lg:w-1/2 relative">
                        <div className="aspect-square rounded-lg bg-slate-200 overflow-hidden relative shadow-xl">
                            <div className="absolute inset-0 flex items-center justify-center bg-slate-100 text-slate-400">
                                {/* Placeholder for Factory Image */}
                                <span className="text-lg font-semibold">[Factory / Machine Image]</span>
                            </div>
                            {/* Decorative Elements */}
                            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-600 rounded-lg -z-10"></div>
                            <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-blue-600 rounded-lg -z-10"></div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
