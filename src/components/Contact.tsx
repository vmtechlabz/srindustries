"use client";

import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-2 block">
                        Get in Touch
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 font-heading">
                        Contact Us
                    </h2>
                    <div className="w-20 h-1 bg-blue-600 mx-auto mt-4"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Contact Info */}
                    <div className="bg-slate-50 p-8 rounded-lg border border-slate-100 h-full">
                        <h3 className="text-2xl font-bold text-slate-900 mb-6 font-heading">Factory Address</h3>

                        <div className="space-y-6">
                            <div className="flex items-start">
                                <MapPin className="h-6 w-6 text-blue-600 mt-1 shrink-0" />
                                <div className="ml-4">
                                    <p className="font-medium text-slate-900">Registered Office & Works</p>
                                    <p className="text-slate-600">
                                        107, 2nd Cross Street, Gowdanapalya,<br />
                                        Uttarahalli Hobli, Bengaluru, Karnataka - 560061.
                                    </p>
                                    <p className="text-slate-600 mt-2 font-medium">GSTIN: 29AWKPD9931H1Z5</p>
                                </div>
                            </div>

                            <div className="flex items-center">
                                <Phone className="h-6 w-6 text-blue-600 shrink-0" />
                                <div className="ml-4">
                                    <p className="font-medium text-slate-900">Phone</p>
                                    <p className="text-slate-600">+91 98804 38052</p>
                                </div>
                            </div>

                            <div className="flex items-center">
                                <Mail className="h-6 w-6 text-blue-600 shrink-0" />
                                <div className="ml-4">
                                    <p className="font-medium text-slate-900">Email</p>
                                    <p className="text-slate-600">info@srindustriescorp.com</p>
                                </div>
                            </div>

                            <div className="mt-8">
                                <h4 className="font-bold text-slate-900 mb-2">Business Hours</h4>
                                <p className="text-slate-600">Monday – Saturday: 9:00 AM – 7:00 PM</p>
                                <p className="text-slate-600">Sunday: Closed</p>
                            </div>
                        </div>

                        {/* Google Map */}
                        <div className="mt-8 h-64 bg-slate-200 rounded-lg overflow-hidden">
                            <iframe 
                                src="https://maps.google.com/maps?q=107,+2nd+Cross+Street,+Gowdanapalya,+Uttarahalli+Hobli,+Bengaluru,+Karnataka+560061&hl=en&z=16&output=embed"
                                width="100%" 
                                height="100%" 
                                style={{ border: 0 }} 
                                allowFullScreen
                                loading="lazy" 
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Google Map"
                            ></iframe>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-lg shadow-lg border border-slate-100">
                        <h3 className="text-2xl font-bold text-slate-900 mb-6 font-heading">Send Us a Message</h3>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full px-4 py-3 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        className="w-full px-4 py-3 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="Your Phone Number"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    className="w-full px-4 py-3 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    placeholder="your.email@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                                <select
                                    id="subject"
                                    className="w-full px-4 py-3 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                >
                                    <option>General Inquiry</option>
                                    <option>Request for Quote</option>
                                    <option>Careers</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    className="w-full px-4 py-3 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    placeholder="How can we help you?"
                                ></textarea>
                            </div>

                            <button
                                type="button"
                                className="w-full bg-blue-600 text-white font-bold py-4 rounded-md hover:bg-blue-700 transition-colors shadow-lg hover:shadow-blue-500/25 flex items-center justify-center gap-2 uppercase tracking-wide"
                            >
                                Send Message <Send className="h-5 w-5" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
