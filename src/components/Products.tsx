"use client";

import { Hammer, Box, Layers, Anchor, Settings } from "lucide-react";
import { motion } from "framer-motion";

const products = [
    {
        title: "Press Tools",
        icon: Hammer,
        items: ["Compound Tools", "Progressive Tools", "Blanking Tools", "Piercing Tools", "Bending & Forming Tools", "Deep Draw Tools"],
    },
    {
        title: "Injection Moulds",
        icon: Box,
        items: ["Automotive Plastic Moulds", "Industrial Component Moulds", "Multi-cavity Moulds", "Household Plastic Product Moulds"],
    },
    {
        title: "Die Casting Dies",
        icon: Layers,
        items: ["Gravity Die", "Pressure Die Casting (HPDC & LPDC)", "Aluminium & Zinc Die Casting Dies"],
    },
    {
        title: "Jigs & Fixtures",
        icon: Anchor,
        items: ["Welding Fixtures", "Inspection Jigs", "Assembly Fixtures", "Machining Fixtures"],
    },
    {
        title: "Precision Components",
        icon: Settings,
        items: ["Punches", "Bushes", "Guides", "Custom machined components"],
    },
];

export default function Products() {
    return (
        <section id="products" className="py-20 bg-slate-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-2 block">
                        What We Manufacture
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 font-heading">
                        Our Products
                    </h2>
                    <div className="w-20 h-1 bg-blue-600 mx-auto mt-4"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow border border-slate-100 group"
                        >
                            <div className="flex items-center mb-6">
                                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <product.icon className="h-8 w-8" />
                                </div>
                                <h3 className="ml-4 text-xl font-bold text-slate-900 font-heading group-hover:text-blue-600 transition-colors">
                                    {product.title}
                                </h3>
                            </div>
                            <ul className="space-y-2">
                                {product.items.map((item) => (
                                    <li key={item} className="flex items-start text-slate-600 text-sm">
                                        <span className="mr-2 text-blue-400">•</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
