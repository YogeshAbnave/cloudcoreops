import React from 'react';
import { Logo } from './Logo';
import { BrandPattern } from './BrandPattern';
import { Phone, Mail, MapPin, Globe, User } from 'lucide-react';

export function BusinessCard() {
    return (
        <section className="py-20 bg-black/20 overflow-hidden">
            <div className="container-max">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-white mb-4">Digital Business Card</h2>
                    <p className="text-brand-grey">Professional identity for client visits and networking.</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 justify-center items-center">
                    {/* Front of Card */}
                    <div className="w-[3.5in] h-[2in] bg-brand-charcoal relative rounded-xl overflow-hidden shadow-2xl border border-brand-yellow/20 flex flex-col items-center justify-center group hover:scale-105 transition-transform duration-500 shrink-0">
                        {/* Background Pattern */}
                        <div className="absolute inset-0 opacity-20">
                            <BrandPattern />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-br from-brand-charcoal via-transparent to-brand-yellow/5"></div>

                        {/* Content */}
                        <div className="relative z-10 flex flex-col items-center">
                            <Logo className="w-16 h-16 text-brand-yellow mb-3" />
                            <h3 className="text-2xl font-bold text-white tracking-tight">
                                Cloud<span className="text-brand-yellow">Core</span>Ops
                            </h3>
                            <div className="h-0.5 w-12 bg-brand-yellow/50 my-3"></div>
                            <p className="text-brand-grey text-xs tracking-widest uppercase">Enterprise AI & Cloud Systems</p>
                        </div>
                    </div>

                    {/* Back of Card */}
                    <div className="w-[3.5in] h-[2in] bg-brand-charcoal relative rounded-xl overflow-hidden shadow-2xl border border-brand-yellow/20 group hover:scale-105 transition-transform duration-500 shrink-0">
                        {/* Background Pattern */}
                        <div className="absolute inset-0 opacity-10 rotate-180">
                            <BrandPattern />
                        </div>

                        <div className="relative z-10 h-full flex flex-col p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h4 className="text-white font-bold text-lg">Yogesh Abnave</h4>
                                    <p className="text-brand-yellow text-xs font-semibold uppercase tracking-wide">Founder & Principal Architect</p>
                                </div>
                                <Logo className="w-8 h-8 text-brand-yellow opacity-80" />
                            </div>

                            <div className="flex-grow flex flex-col justify-end gap-2">
                                <div className="flex items-center gap-2 text-[10px] text-gray-300">
                                    <Phone className="w-3 h-3 text-brand-yellow shrink-0" />
                                    <span>+91 73505 20555</span>
                                </div>
                                <div className="flex items-center gap-2 text-[10px] text-gray-300">
                                    <Mail className="w-3 h-3 text-brand-yellow shrink-0" />
                                    <span>contact.ccops@gmail.com</span>
                                </div>
                                <div className="flex items-center gap-2 text-[10px] text-gray-300">
                                    <Globe className="w-3 h-3 text-brand-yellow shrink-0" />
                                    <span>cloud-core-ops.web.app</span>
                                </div>
                                <div className="flex items-start gap-2 text-[10px] text-gray-300 mt-1">
                                    <MapPin className="w-3 h-3 text-brand-yellow shrink-0 mt-0.5" />
                                    <span className="leading-tight">Sai Nagar, Gondhalenagar, Satavwadi,<br />Hadapsar, Pune, MH 411028</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="text-center mt-8">
                    <button
                        onClick={() => window.print()}
                        className="px-6 py-2 bg-brand-yellow text-brand-charcoal font-bold rounded-full hover:bg-white transition-colors"
                    >
                        Print / Save as PDF
                    </button>
                </div>
            </div>
        </section>
    );
}
