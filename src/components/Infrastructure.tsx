"use client";

import { Wrench, Settings, RotateCw, Factory, Grid, Compass } from "lucide-react";
import { motion } from "framer-motion";

const infrastructureCategories = [
    {
        title: "Milling Machines",
        icon: Grid,
        machines: [
            "DMG Milling Machine",
            "HMT FN-3 Milling Machine",
            "Ajex Milling Machine",
            "Anayak Milling Machine",
            "Harisson Milling Machine",
        ]
    },
    {
        title: "Lathe Machines",
        icon: RotateCw,
        machines: [
            "Enterprises-2215 Lathe",
            "Hicut Lathe Machine",
            "Sabari Lathe",
            "Enterprises-1330 Lathe",
            "GMT Lathe",
            "Enterprises-400 Lathe (x2)",
            "Tiger Lathe Machine",
        ]
    },
    {
        title: "Drilling Machines",
        icon: Compass,
        machines: [
            "MMT Drilling Machine",
            "Eifco Drilling Machine",
            "MEW Drilling Machine",
            "MEW Drilling Machine-1",
            "Epco Drilling Machine",
        ]
    },
    {
        title: "Grinding Machines",
        icon: Settings,
        machines: [
            "CNC Surface Grinding",
            "Avro Surface Grinding Machine",
            "Bhurji Surface Grinding Machine",
        ]
    },
    {
        title: "Specialized Equipment",
        icon: Factory,
        machines: [
            "Sodick A325 (EDM)",
            "Injection Moulding Machine (3 Nos)",
        ]
    }
];

export default function Infrastructure() {
    return (
        <section className="py-20 bg-slate-50 border-t border-slate-100">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-2 block">
                        Our Capabilities
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 font-heading mb-4">
                        State-of-the-Art Infrastructure
                    </h2>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        Equipped with a comprehensive array of high-precision machinery, we are capable of meeting complex manufacturing demands with exact specifications and superior finish quality.
                    </p>
                    <div className="w-20 h-1 bg-blue-600 mx-auto mt-6"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {infrastructureCategories.map((category, index) => {
                        const Icon = category.icon;
                        return (
                            <motion.div 
                                key={category.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-white rounded-xl p-8 shadow-lg shadow-slate-200/50 border border-slate-100 hover:shadow-xl hover:border-blue-100 transition-all group"
                            >
                                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
                                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 font-heading">
                                        {category.title}
                                    </h3>
                                </div>
                                <ul className="space-y-3">
                                    {category.machines.map((machine, mIndex) => (
                                        <li key={mIndex} className="flex items-start gap-3">
                                            <Wrench className="w-4 h-4 text-slate-400 mt-1 shrink-0" />
                                            <span className="text-slate-600 font-medium">{machine}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
