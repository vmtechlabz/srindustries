"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";

export default function HomeWhyChooseUs() {
    return (
        <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
            
            {/* Background elements */}
            <div className="absolute inset-0 z-0 opacity-10">
                <Image
                    src="/Gemini_Generated_Image_li8pnli8pnli8pnl (7)_converted.webp"
                    alt="Precision Engineering Background"
                    fill
                    className="object-cover"
                />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent z-0"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-2xl">
                    <span className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-2 block">
                        Why Choose SR Industries
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-heading">
                        Uncompromising Quality & Precision
                    </h2>
                    <p className="text-slate-300 text-lg leading-relaxed mb-8">
                        We don’t just manufacture tools; we engineer solutions that drive your production forward. Our commitment to zero-defect manufacturing ensures maximum durability and precision.
                    </p>

                    <div className="space-y-4 mb-10">
                        {[
                            "100% Quality Checked & Validated",
                            "State-of-the-art Infrastructure",
                            "Rapid Prototyping & Custom Solutions",
                            "Strict adherence to ISO standards"
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-400 shrink-0" />
                                <span className="text-slate-200 font-medium">{item}</span>
                            </div>
                        ))}
                    </div>

                    <Link 
                        href="/contact" 
                        className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-bold rounded-sm hover:bg-blue-700 transition-all uppercase tracking-wide shadow-lg hover:shadow-blue-500/25"
                    >
                        Request a Quote <ArrowRight className="h-5 w-5" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
