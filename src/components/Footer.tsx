import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Linkedin, Facebook, Twitter, Instagram } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer id="contact" className="bg-slate-900 text-slate-300 pattern-grid font-sans">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Company Info */}
                    <div>
                        <div className="flex items-center gap-4 mb-6">
                            <Image src="/sr-logo.jpg" alt="SR Industries Logo" width={72} height={72} className="object-contain bg-white rounded-md p-1" />
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold uppercase tracking-tight text-white font-heading">
                                    SR Industries
                                </span>
                                <span className="text-xs text-slate-400 font-medium tracking-widest uppercase mb-1">
                                    Tools & Die Manufacturing Co.
                                </span>
                                <span className="text-xs text-slate-400 font-medium tracking-widest uppercase">
                                    GSTIN: 29AWKPD9931H1Z5
                                </span>
                            </div>
                        </div>
                        <p className="text-sm leading-relaxed mb-6 text-slate-400">
                            Delivering high-precision engineering solutions for global industries.
                            Specializing in dies, moulds, press tools, and custom components since 2010.
                        </p>
                        <div className="flex space-x-4">
                            {[Linkedin, Facebook, Twitter, Instagram].map((Icon, idx) => (
                                <a
                                    key={idx}
                                    href="#"
                                    className="p-2 bg-slate-800 rounded-full hover:bg-blue-600 hover:text-white transition-colors"
                                >
                                    <Icon className="h-4 w-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-bold uppercase tracking-wide mb-6 font-heading">
                            Quick Links
                        </h3>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
                            <li><Link href="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
                            <li><Link href="/products" className="hover:text-blue-400 transition-colors">Products</Link></li>
                            <li><Link href="/services" className="hover:text-blue-400 transition-colors">Services</Link></li>
                            <li><Link href="/industries" className="hover:text-blue-400 transition-colors">Industries</Link></li>
                        </ul>
                    </div>

                    {/* Products */}
                    <div>
                        <h3 className="text-white font-bold uppercase tracking-wide mb-6 font-heading">
                            Our Products
                        </h3>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="/products" className="hover:text-blue-400 transition-colors">Press Tools</Link></li>
                            <li><Link href="/products" className="hover:text-blue-400 transition-colors">Injection Moulds</Link></li>
                            <li><Link href="/products" className="hover:text-blue-400 transition-colors">Die Casting Dies</Link></li>
                            <li><Link href="/products" className="hover:text-blue-400 transition-colors">Jigs & Fixtures</Link></li>
                            <li><Link href="/products" className="hover:text-blue-400 transition-colors">Precision Components</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white font-bold uppercase tracking-wide mb-6 font-heading">
                            Contact Us
                        </h3>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start space-x-3">
                                <MapPin className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                                <span>
                                    NO. 107, 2ND CROSS, GOWDANAPALYA,<br />
                                    SUBRAMANYAPURA POST, BANGALORE - 560061.
                                </span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone className="h-5 w-5 text-blue-500 shrink-0" />
                                <span>+91 98804 38052</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail className="h-5 w-5 text-blue-500 shrink-0" />
                                <span>info@srindustriescorp.com</span>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
                    <p>© {currentYear} SR Industries. All Rights Reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-slate-300">Privacy Policy</Link>
                        <Link href="#" className="hover:text-slate-300">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
