"use client";

import { Car, Zap, Plane, ShoppingBag, Home, Truck, Package } from "lucide-react";

const industries = [
    { name: "Automotive", icon: Car },
    { name: "Electrical & Electronics", icon: Zap },
    { name: "Aerospace", icon: Plane },
    { name: "Consumer Goods", icon: ShoppingBag },
    { name: "Home Appliances", icon: Home },
    { name: "Heavy Engineering", icon: Truck },
    { name: "Packaging Industry", icon: Package },
];

export default function Industries() {
    return (
        <section id="industries" className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-2 block">
                        Who We Serve
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 font-heading">
                        Industries We Serve
                    </h2>
                    <div className="w-20 h-1 bg-blue-600 mx-auto mt-4"></div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {industries.map((industry) => (
                        <div
                            key={industry.name}
                            className="group p-6 border border-slate-100 rounded-lg hover:border-blue-100 hover:shadow-lg transition-all text-center flex flex-col items-center justify-center bg-slate-50 hover:bg-white"
                        >
                            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-slate-400 group-hover:text-blue-600 group-hover:bg-blue-50 transition-colors mb-4 shadow-sm">
                                <industry.icon className="h-7 w-7" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-700 group-hover:text-slate-900 transition-colors">
                                {industry.name}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
