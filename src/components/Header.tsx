"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, Mail, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navigation = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Services", href: "/services" },
    { name: "Industries", href: "/industries" },
    { name: "Process", href: "/process" },
];

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3">
                        <Image src="/sr-logo.jpg" alt="SR Industries Logo" width={56} height={56} className="object-contain rounded-md" />
                        <div className="flex flex-col">
                            <span className="text-xl md:text-2xl font-bold uppercase tracking-tight text-slate-900 font-heading">
                                SR Industries
                            </span>
                            <span className="text-[10px] md:text-xs text-slate-500 font-medium tracking-widest uppercase hidden sm:block">
                                Tools & Die Manufacturing Co.
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-5">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="text-[13px] font-semibold text-slate-700 hover:text-blue-600 transition-colors uppercase tracking-tight"
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Link
                            href="/contact"
                            className="px-4 py-2 bg-blue-600 text-white text-[13px] font-bold uppercase tracking-tight rounded-sm hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
                        >
                            Get Quote
                        </Link>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
                    >
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white border-t border-slate-100 overflow-hidden shadow-lg absolute w-full"
                    >
                        <div className="px-6 py-4 flex flex-col space-y-3">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors uppercase tracking-tight py-2 border-b border-slate-50 last:border-0"
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <div className="pt-2">
                                <Link
                                    href="/contact"
                                    onClick={() => setIsOpen(false)}
                                    className="block w-full text-center px-4 py-3 bg-blue-600 text-white text-sm font-bold uppercase tracking-tight rounded-sm hover:bg-blue-700 transition-colors shadow-sm"
                                >
                                    Get Quote
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
