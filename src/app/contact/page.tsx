'use client';

import Link from 'next/link';
import { MessageCircle, Phone, Mail, MapPin, Car, TramFront, Clock, Baby, Facebook, Instagram, Twitter, Send } from 'lucide-react';
import ResourcesAccordion, { FAQItem } from '@/components/ResourcesAccordion';

const contactFaqs: FAQItem[] = [
    {
        id: 'enroll',
        title: 'How do I enroll my child?',
        content: 'You can start the enrollment process by filling out the inquiry form above or visiting our Admissions page for more details.',
        theme: 'sky'
    },
    {
        id: 'book-tour',
        title: 'Can I book a tour online?',
        content: 'Yes! Use the \'Book a Tour\' button in the menu or select \'Book a Tour\' as the reason in the contact form above.',
        theme: 'sky'
    },
    {
        id: 'ages',
        title: 'What ages do you accept?',
        content: 'We accept children from 6 months (Infants) up to 12 years old (After-School Care).',
        theme: 'sky'
    },
    {
        id: 'start',
        title: 'How soon can my child start?',
        content: 'Start dates depend on availability in the specific age group. Contact us to check current openings.',
        theme: 'sky'
    }
];

export default function Contact() {
    return (
        <main className="min-h-screen font-sans bg-white selection:bg-yellow-200 selection:text-gray-900">

            {/* Hero Section */}
            <section className="relative pt-32 pb-32 lg:pt-40 lg:pb-48 overflow-hidden bg-[#5ABFF2]">
                <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                <div className="absolute bottom-10 right-10 w-64 h-64 bg-yellow-300/20 rounded-full blur-3xl"></div>
                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                    <div className="max-w-4xl mx-auto animate-on-scroll is-visible">
                        <div className="inline-flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-full p-3 mb-6">
                            <MessageCircle className="text-white" size={32} />
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 font-heading text-white">
                            Get in Touch with <br /><span className="text-yellow-300">Dammy&apos;s Daycare</span>
                        </h1>
                        <p className="text-xl md:text-2xl mb-4 text-white/90 font-light max-w-2xl mx-auto">
                            Have questions about enrollment, our programs, or scheduling a tour?
                        </p>
                        <p className="text-sm text-white/80 bg-white/10 backdrop-blur-sm inline-block px-4 py-2 rounded-full">
                            📧 We typically respond within 1-2 business days
                        </p>
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
                    <svg
                        data-name="Layer 1"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 1200 120"
                        preserveAspectRatio="none"
                        className="relative block h-16 sm:h-24 w-full fill-white"
                    >
                        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
                    </svg>
                </div>
            </section>

            {/* Contact Info Grid */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-on-scroll is-visible">
                        {/* Call Us */}
                        <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow border border-gray-100">
                            <div className="bg-green-100 text-green-600 p-3 rounded-full inline-flex mb-4">
                                <Phone size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">Call Us</h3>
                            <a href="tel:+18195937039" className="text-gray-700 font-medium mb-2 block hover:text-sky-500 transition-colors">
                                +1(819) 593-7039
                            </a>
                            <p className="text-sm text-gray-500">Best for time-sensitive questions</p>
                        </div>
                        {/* Email Us */}
                        <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow border border-gray-100">
                            <div className="bg-blue-100 text-blue-600 p-3 rounded-full inline-flex mb-4">
                                <Mail size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">Email Us</h3>
                            <a href="mailto:alexakerele24@gmail.com" className="text-gray-700 font-medium mb-2 block hover:text-sky-500 transition-colors break-all">
                                alexakerele24@gmail.com
                            </a>
                            <p className="text-sm text-gray-500">Usually reply within 1-2 business days</p>
                        </div>
                        {/* Visit Us */}
                        <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow border border-gray-100">
                            <div className="bg-purple-100 text-purple-600 p-3 rounded-full inline-flex mb-4">
                                <MapPin size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">Visit Us</h3>
                            <a
                                href="https://www.google.com/maps/search/?api=1&query=75+Ann+Street,+London,+Ontario,+Canada"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-700 font-medium mb-2 block hover:text-sky-500 transition-colors"
                            >
                                75 Ann Street, London, Ontario, Canada.
                            </a>
                            <p className="text-sm text-gray-500">Tours available by appointment</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section id="contact-form" className="py-20 bg-gradient-to-b from-white to-sky-50">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="max-w-3xl mx-auto">
                        <div className="text-center mb-12 animate-on-scroll is-visible">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">Send Us a Message</h2>
                            <p className="text-lg text-gray-600">Fill out the form below and we&apos;ll get back to you as soon as possible.</p>
                        </div>
                        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 animate-on-scroll delay-200 is-visible">
                            <form className="space-y-6">
                                <div>
                                    <label htmlFor="fullName" className="block text-sm font-bold text-gray-700 mb-2">Full Name *</label>
                                    <input
                                        id="fullName"
                                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-none transition-colors"
                                        placeholder="John Doe"
                                        type="text"
                                        name="fullName"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">Email Address *</label>
                                    <input
                                        id="email"
                                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-none transition-colors"
                                        placeholder="alexakerele24@gmail.com"
                                        type="email"
                                        name="email"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2">
                                        Phone Number <span className="text-gray-400 font-normal">(optional)</span>
                                    </label>
                                    <input
                                        id="phone"
                                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-none transition-colors"
                                        placeholder="+1(819) 593-7039"
                                        type="tel"
                                        name="phone"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="reason" className="block text-sm font-bold text-gray-700 mb-2">Reason for Contact *</label>
                                    <select
                                        id="reason"
                                        name="reason"
                                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-none transition-colors"
                                        required
                                    >
                                        <option value="">Select a reason...</option>
                                        <option value="Admissions">Admissions</option>
                                        <option value="Book a Tour">Book a Tour</option>
                                        <option value="Program Information">Program Information</option>
                                        <option value="Parent Support">Parent Support</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">Your Message *</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={6}
                                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-none transition-colors resize-none"
                                        placeholder="Tell us how we can help you..."
                                        required
                                    ></textarea>
                                </div>
                                <div className="flex items-start gap-3">
                                    <input
                                        id="newsletter"
                                        className="mt-1 w-5 h-5 rounded border-2 border-gray-300 text-sky-500 focus:ring-sky-400"
                                        type="checkbox"
                                        name="newsletter"
                                    />
                                    <label htmlFor="newsletter" className="text-sm text-gray-600">
                                        Subscribe to our newsletter for updates about programs, events, and parenting tips.
                                    </label>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-lg font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                                >
                                    <Send size={20} />
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Location Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-12 animate-on-scroll is-visible">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">Visit Our Location</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Conveniently located in London, Ontario with easy access to public transportation and ample parking.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center animate-on-scroll delay-200 is-visible">
                        <div className="space-y-6">
                            {/* Address */}
                            <div className="bg-sky-50 rounded-2xl p-6 border-l-4 border-sky-400">
                                <div className="flex items-start gap-4">
                                    <div className="bg-sky-400 p-3 rounded-full text-white flex-shrink-0">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800 text-lg mb-2">Address</h3>
                                        <p className="text-gray-700">75 Ann Street</p>
                                        <p className="text-gray-700">London, Ontario, Canada</p>
                                    </div>
                                </div>
                            </div>
                            {/* Parking */}
                            <div className="bg-yellow-50 rounded-2xl p-6 border-l-4 border-yellow-400">
                                <div className="flex items-start gap-4">
                                    <div className="bg-yellow-400 p-3 rounded-full text-gray-900 flex-shrink-0">
                                        <Car size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800 text-lg mb-2">Parking Information</h3>
                                        <p className="text-gray-700">Dedicated parking available for parents and visitors with easy drop-off and pick-up zones.</p>
                                    </div>
                                </div>
                            </div>
                            {/* Public Transport */}
                            <div className="bg-purple-50 rounded-2xl p-6 border-l-4 border-purple-400">
                                <div className="flex items-start gap-4">
                                    <div className="bg-purple-400 p-3 rounded-full text-white flex-shrink-0">
                                        <TramFront size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800 text-lg mb-2">Public Transport</h3>
                                        <p className="text-gray-700">Easily accessible by London Transit Commission (LTC) routes connecting downtown and university corridors.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Map Preview */}
                        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                            <div className="bg-gray-200 w-full aspect-[4/3] flex items-center justify-center text-gray-500 relative overflow-hidden">
                                <img
                                    alt="Map location preview"
                                    className="w-full h-full object-cover"
                                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800"
                                />
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-sky-900/60 to-purple-900/60 backdrop-blur-[2px]">
                                    <MapPin size={48} className="text-yellow-400 mb-2 drop-shadow-md" />
                                    <p className="text-white font-bold text-center px-4 text-lg">75 Ann Street, London, ON</p>
                                    <a
                                        href="https://www.google.com/maps/search/?api=1&query=75+Ann+Street,+London,+Ontario,+Canada"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-4 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-6 py-2.5 rounded-full shadow-lg hover:shadow-xl transition-all inline-block"
                                    >
                                        Open in Google Maps
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Hours of Operation */}
            <section className="py-20 bg-gradient-to-b from-sky-50 to-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-12 animate-on-scroll is-visible">
                        <div className="inline-flex items-center justify-center bg-yellow-100 rounded-full p-3 mb-4">
                            <Clock size={32} className="text-yellow-600" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">Hours of Operation</h2>
                        <p className="text-lg text-gray-600">We&apos;re here when you need us most.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-on-scroll delay-200 is-visible">
                        {/* Daycare Hours */}
                        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                            <div className="bg-sky-100 text-sky-600 p-4 rounded-full inline-flex mb-4">
                                <Clock size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-3">Daycare Hours</h3>
                            <p className="text-gray-600 font-medium mb-1">Monday - Friday</p>
                            <p className="text-2xl font-bold text-sky-600 mb-3">7:30 AM - 6:00 PM</p>
                            <p className="text-sm text-gray-500">Closed on weekends and major holidays</p>
                        </div>
                        {/* Office Hours */}
                        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                            <div className="bg-green-100 text-green-600 p-4 rounded-full inline-flex mb-4">
                                <Phone size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-3">Office/Phone Hours</h3>
                            <p className="text-gray-600 font-medium mb-1">Monday - Friday</p>
                            <p className="text-2xl font-bold text-sky-600 mb-3">9:00 AM - 4:00 PM</p>
                            <p className="text-sm text-gray-500">Best time to call for inquiries</p>
                        </div>
                        {/* Tour Hours */}
                        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                            <div className="bg-purple-100 text-purple-600 p-4 rounded-full inline-flex mb-4">
                                <Clock size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-3">Tour Hours</h3>
                            <p className="text-gray-600 font-medium mb-1">Weekday Mornings</p>
                            <p className="text-2xl font-bold text-sky-600 mb-3">9:00 AM - 11:00 AM</p>
                            <p className="text-sm text-gray-500">By appointment only</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick FAQs */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12 animate-on-scroll is-visible">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">Quick FAQs</h2>
                            <p className="text-lg text-gray-600">Find answers to commonly asked questions.</p>
                        </div>
                        <div className="animate-on-scroll delay-200 is-visible">
                            <ResourcesAccordion faqs={contactFaqs} defaultColor="gray" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Stay Connected */}
            <section className="py-20 bg-gradient-to-b from-white to-sky-50">
                <div className="container mx-auto px-4 md:px-6 text-center">
                    <div className="max-w-2xl mx-auto animate-on-scroll is-visible">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">Stay Connected</h2>
                        <p className="text-lg text-gray-600 mb-8">
                            Follow us on social media for daily updates, photos of activities, parenting tips, and community events.
                        </p>
                        <div className="flex justify-center gap-6">
                            <Link href="#" className="bg-gray-800 hover:bg-blue-600 text-white p-4 rounded-full transition-all shadow-lg hover:shadow-xl">
                                <Facebook size={28} />
                            </Link>
                            <Link href="#" className="bg-gray-800 hover:bg-pink-600 text-white p-4 rounded-full transition-all shadow-lg hover:shadow-xl">
                                <Instagram size={28} />
                            </Link>
                            <Link href="#" className="bg-gray-800 hover:bg-sky-500 text-white p-4 rounded-full transition-all shadow-lg hover:shadow-xl">
                                <Twitter size={28} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-10 left-10 w-32 h-32 bg-sky-400 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-10 right-10 w-64 h-64 bg-yellow-400 rounded-full blur-3xl"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-400 rounded-full blur-3xl"></div>
                </div>
                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                    <div className="max-w-3xl mx-auto animate-on-scroll is-visible">
                        <div className="inline-flex items-center justify-center bg-sky-100 rounded-full p-3 mb-6">
                            <Baby size={32} className="text-sky-600" />
                        </div>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 font-heading">
                            We&apos;re Here to Support Your Family
                        </h2>
                        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                            Whether you have questions about enrollment, want to schedule a tour, or just need to talk, we&apos;re always happy to hear from you.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="#contact-form"
                                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-lg font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                            >
                                Send Us a Message
                            </Link>
                            <Link
                                href="/admissions"
                                className="bg-sky-500 hover:bg-sky-600 text-white text-lg font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                            >
                                Learn About Admissions
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

        </main>
    );
}
