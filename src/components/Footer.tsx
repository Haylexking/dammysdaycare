import Link from 'next/link';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[#5ABFF2] text-white pt-20 pb-10 rounded-t-[3rem] -mt-8 relative z-20">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Column 1: Brand */}
                    <div>
                        <Link href="/" className="flex items-center gap-2 mb-6 group">
                            <div className="bg-white p-2 rounded-full text-[#5ABFF2] group-hover:bg-yellow-400 group-hover:text-white transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"></path>
                                    <path d="M15 12h.01"></path>
                                    <path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"></path>
                                    <path d="M9 12h.01"></path>
                                </svg>
                            </div>
                            <span className="text-2xl font-bold font-heading text-white">Dammy&apos;s<span className="text-yellow-200">Daycare</span></span>
                        </Link>
                        <p className="text-white/90 mb-6 leading-relaxed">
                            Nurturing young minds and hearts in a safe, loving environment. We are dedicated to providing the best early childhood education.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="bg-white/20 hover:bg-white hover:text-[#5ABFF2] p-2 rounded-full transition-all" aria-label="Facebook">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                                </svg>
                            </a>
                            <a href="#" className="bg-white/20 hover:bg-white hover:text-[#5ABFF2] p-2 rounded-full transition-all" aria-label="Instagram">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                                </svg>
                            </a>
                            <a href="#" className="bg-white/20 hover:bg-white hover:text-[#5ABFF2] p-2 rounded-full transition-all" aria-label="Twitter">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-12.7 12.5S.2 5.3 4.1 9c-3.1-4.2 2.4-11.3 8-6.7 0 0 4.1 7 8 2.8 1 .5 2 1.4 2 1.4z"></path>
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="text-xl font-bold mb-6 text-yellow-200">Quick Links</h3>
                        <ul className="space-y-3">
                            <li><Link href="/about-us" className="text-white/90 hover:text-white hover:pl-2 transition-all block">About Us</Link></li>
                            <li><Link href="/programs" className="text-white/90 hover:text-white hover:pl-2 transition-all block">Our Programs</Link></li>
                            <li><Link href="/admissions" className="text-white/90 hover:text-white hover:pl-2 transition-all block">Admissions</Link></li>
                            <li><Link href="/parent-resources" className="text-white/90 hover:text-white hover:pl-2 transition-all block">Parent Resources</Link></li>
                            <li><Link href="/contact" className="text-white/90 hover:text-white hover:pl-2 transition-all block">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Contact Us */}
                    <div>
                        <h3 className="text-xl font-bold mb-6 text-yellow-200">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-1 flex-shrink-0 text-yellow-200">
                                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                                    <circle cx="12" cy="10" r="3"></circle>
                                </svg>
                                <a
                                    href="https://www.google.com/maps/search/?api=1&query=75+Ann+Street,+London,+Ontario,+Canada"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-yellow-200 transition-colors"
                                >
                                    75 Ann Street,<br />London, Ontario, Canada.
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 text-yellow-200">
                                    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path>
                                </svg>
                                <a href="tel:+18195937039" className="hover:text-yellow-200 transition-colors">
                                    +1(819) 593-7039
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 text-yellow-200">
                                    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                                    <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                                </svg>
                                <a href="mailto:alexakerele24@gmail.com" className="hover:text-yellow-200 transition-colors break-all">
                                    alexakerele24@gmail.com
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Find Us */}
                    <div>
                        <h3 className="text-xl font-bold mb-6 text-yellow-200">Find Us</h3>
                        <div className="bg-white/10 p-2 rounded-xl">
                            <div className="bg-gray-200 w-full h-40 rounded-lg flex items-center justify-center text-gray-500 overflow-hidden relative">
                                <img alt="Location map preview" className="w-full h-full object-cover opacity-80" src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=400" />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                                    <a
                                        href="https://www.google.com/maps/search/?api=1&query=75+Ann+Street,+London,+Ontario,+Canada"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-white hover:bg-yellow-300 text-gray-800 text-xs font-bold px-3 py-1.5 rounded shadow-md transition-colors"
                                    >
                                        View on Google Maps
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/20 pt-8 text-center text-white/70 text-sm">
                    <p>&copy; {currentYear} Dammy&apos;s Daycare. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
