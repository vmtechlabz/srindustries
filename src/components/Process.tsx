"use client";

const steps = [
    { id: 1, title: "Requirement Analysis", description: "Consultation & Requirement Gathering" },
    { id: 2, title: "Design & Modeling", description: "3D Design & CAD Modelling" },
    { id: 3, title: "CAM Programming", description: "Toolpath Programming" },
    { id: 4, title: "Material Selection", description: "Testing & Material Selection" },
    { id: 5, title: "Machining", description: "CNC Machining & EDM Operations" },
    { id: 6, title: "Assembly", description: "Assembly & Fitting" },
    { id: 7, title: "Validation", description: "Trial, Testing & Validation" },
    { id: 8, title: "Delivery", description: "Final Delivery to Client" },
];

export default function Process() {
    return (
        <section id="process" className="py-20 bg-slate-900 text-white relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-2 block">
                        How We Work
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-white font-heading">
                        Our Manufacturing Process
                    </h2>
                    <div className="w-20 h-1 bg-blue-600 mx-auto mt-4"></div>
                </div>

                <div className="relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-700 -translate-y-1/2 z-0"></div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
                        {steps.map((step, index) => (
                            <div key={step.id} className="relative group">
                                <div className="flex flex-col items-center text-center">
                                    <div className="w-12 h-12 bg-slate-800 border-2 border-blue-600 rounded-full flex items-center justify-center text-lg font-bold text-white mb-4 group-hover:bg-blue-600 transition-colors shadow-lg shadow-blue-900/20 z-10">
                                        {step.id}
                                    </div>
                                    <h3 className="text-lg font-bold text-blue-400 mb-2">{step.title}</h3>
                                    <p className="text-sm text-slate-400 max-w-[200px]">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
