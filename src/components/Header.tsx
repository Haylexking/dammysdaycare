'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about-us', label: 'About Us' },
    { href: '/programs', label: 'Programs' },
    { href: '/parent-resources', label: 'Parent Resources' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/admissions', label: 'Admissions' },
    { href: '/contact', label: 'Contact' },
];

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();

    const getNavLinkClass = (href: string) => {
        const isActive = pathname === href || (pathname.startsWith(href) && href !== '/');
        const baseClasses = 'font-bold transition-colors text-sm tracking-wide block py-2 lg:py-0';
        const inactiveClasses = 'text-gray-700 hover:text-sky-500';
        const activeClasses = 'text-sky-500';
        return `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`;
    };

    return (
        <nav className="fixed w-full z-50 transition-all duration-300 py-4 bg-white/90 backdrop-blur-sm shadow-sm text-gray-800">
            <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="bg-sky-400 p-2 rounded-full text-white group-hover:bg-yellow-400 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"></path>
                            <path d="M15 12h.01"></path>
                            <path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"></path>
                            <path d="M9 12h.01"></path>
                        </svg>
                    </div>
                    <span className="text-2xl font-bold font-heading text-gray-800">Dammy&apos;s<span className="text-sky-500">Daycare</span></span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link key={link.href} href={link.href} className={getNavLinkClass(link.href)}>
                            {link.label}
                        </Link>
                    ))}
                    <Link href="/book-a-tour" className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-2 px-6 rounded-full transition-all transform hover:scale-105 shadow-md">
                        Book a Tour
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button className="lg:hidden text-gray-800 p-2" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle Menu">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={isMenuOpen ? "M18 6L6 18M6 6l12 12" : "M4 12h16M4 18h16M4 6h16"}></path>
                    </svg>
                </button>
            </div>

            {/* Mobile Menu Panel */}
            {isMenuOpen && (
                <div className="lg:hidden absolute top-full left-0 w-full bg-white border-t shadow-lg py-4 px-4 flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <Link key={link.href} href={link.href} className={getNavLinkClass(link.href)} onClick={() => setIsMenuOpen(false)}>
                            {link.label}
                        </Link>
                    ))}
                    <Link href="/book-a-tour" onClick={() => setIsMenuOpen(false)} className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-2 px-6 rounded-full transition-all text-center inline-block mt-2">
                        Book a Tour
                    </Link>
                </div>
            )}
        </nav>
    );
}
