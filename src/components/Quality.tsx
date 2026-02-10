"use client";

import { CheckSquare, Microscope, Award, FileCheck } from "lucide-react";

export default function Quality() {
    return (
        <section id="quality" className="py-20 bg-slate-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* Content */}
                    <div className="lg:w-1/2 order-2 lg:order-1">
                        <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-2 block">
                            Quality Assurance
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 font-heading">
                            Uncompromising Quality Standards
                        </h2>
                        <p className="text-slate-600 text-lg leading-relaxed mb-8">
                            We follow stringent quality control at every stage of production to ensure that every die and tool meets global standards of precision and durability.
                        </p>

                        <div className="space-y-6">
                            <div className="flex">
                                <div className="shrink-0 mt-1">
                                    <div className="flex items-center justify-center h-10 w-10 rounded-md bg-blue-600 text-white">
                                        <Microscope className="h-6 w-6" />
                                    </div>
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-lg font-bold text-slate-900">Rigorous Testing</h3>
                                    <p className="mt-1 text-slate-600">
                                        Dimensional inspection, hardness testing, surface finish validation, and performance testing.
                                    </p>
                                </div>
                            </div>

                            <div className="flex">
                                <div className="shrink-0 mt-1">
                                    <div className="flex items-center justify-center h-10 w-10 rounded-md bg-blue-600 text-white">
                                        <Award className="h-6 w-6" />
                                    </div>
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-lg font-bold text-slate-900">ISO-Grade Standards</h3>
                                    <p className="mt-1 text-slate-600">
                                        Adherence to ISO-grade machining practices and global die manufacturing guidelines.
                                    </p>
                                </div>
                            </div>

                            <div className="flex">
                                <div className="shrink-0 mt-1">
                                    <div className="flex items-center justify-center h-10 w-10 rounded-md bg-blue-600 text-white">
                                        <FileCheck className="h-6 w-6" />
                                    </div>
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-lg font-bold text-slate-900">Final Validation</h3>
                                    <p className="mt-1 text-slate-600">
                                        Every product undergoes prototype evaluation and trial runs before final delivery.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Visual / Image Placeholder */}
                    <div className="lg:w-1/2 order-1 lg:order-2">
                        <div className="relative rounded-lg bg-slate-900 p-8 shadow-2xl">
                            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-blue-600 rounded-full opacity-20 blur-xl"></div>
                            <div className="relative z-10 border border-slate-700 bg-slate-800/50 backdrop-blur rounded-lg p-8 text-center">
                                <CheckSquare className="h-16 w-16 text-green-500 mx-auto mb-4" />
                                <h3 className="text-2xl font-heading font-bold text-white mb-2">100% Quality Checked</h3>
                                <p className="text-slate-400">Zero defect policy implementation</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
