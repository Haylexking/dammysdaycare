'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
    MapPin, Video, Calendar, User, Eye, BookOpen, CircleHelp,
    FileText, Clock, Phone, Mail, Star, Check
} from 'lucide-react';
import ResourcesAccordion, { FAQItem } from '@/components/ResourcesAccordion';

type TourType = 'In-Person Tour' | 'Virtual Tour' | 'Open House Events';

const tourFaqs: FAQItem[] = [
    {
        id: 'how-long',
        title: 'How long does a tour usually take?',
        content: 'Tours typically last between 30 to 45 minutes, giving you ample time to see the facilities and ask questions.',
        theme: 'sky'
    },
    {
        id: 'bring-child',
        title: 'Can I bring my child to the tour?',
        content: 'Absolutely! We encourage you to bring your child so they can see the environment and meet the teachers.',
        theme: 'sky'
    },
    {
        id: 'bring-anything',
        title: 'Do I need to bring anything with me?',
        content: 'Just yourself and your questions! We\'ll provide you with an information packet to take home.',
        theme: 'sky'
    },
    {
        id: 'reschedule',
        title: 'What if I need to reschedule?',
        content: 'No problem! Just give us a call or email, and we\'ll be happy to find a new time that works for you.',
        theme: 'sky'
    },
    {
        id: 'both-parents',
        title: 'Can both parents/guardians attend?',
        content: 'Yes, we welcome all guardians to attend the tour so everyone can feel comfortable with the decision.',
        theme: 'sky'
    }
];

export default function BookATour() {
    const [selectedTourType, setSelectedTourType] = useState<TourType>('In-Person Tour');

    const handleSelectTourType = (type: TourType) => {
        setSelectedTourType(type);
        document.getElementById('tour-form')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <main className="min-h-screen font-sans bg-white selection:bg-yellow-200 selection:text-gray-900">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-[#5ABFF2]">
                <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                <div className="absolute bottom-10 right-10 w-64 h-64 bg-yellow-300/20 rounded-full blur-3xl"></div>
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                        <div className="lg:w-1/2 text-center lg:text-left text-white">
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 font-heading animate-on-scroll is-visible">
                                Book a Tour of <br /><span className="text-yellow-300">Dammy&apos;s Daycare</span>
                            </h1>
                            <p className="text-xl md:text-2xl mb-4 text-white/90 font-light animate-on-scroll delay-100 is-visible">
                                Come see our classrooms, meet our staff, and experience our nurturing environment in person.
                            </p>
                            <p className="text-lg mb-8 text-white/80 animate-on-scroll delay-200 is-visible">
                                Tours are the perfect way to make a confident childcare choice for your family.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-on-scroll delay-300 is-visible">
                                <button
                                    onClick={() => document.getElementById('tour-form')?.scrollIntoView({ behavior: 'smooth' })}
                                    className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-lg font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                                >
                                    Schedule a Tour
                                </button>
                                <Link
                                    href="/contact"
                                    className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border-2 border-white text-white text-lg font-bold py-4 px-8 rounded-full shadow-lg transition-all text-center"
                                >
                                    Have Questions? Contact Us
                                </Link>
                            </div>
                        </div>
                        <div className="lg:w-1/2 relative">
                            <div className="relative rounded-3xl overflow-hidden border-8 border-white/30 shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500 animate-on-scroll delay-300 is-visible">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    alt="Parent and child touring daycare"
                                    className="w-full h-full object-cover aspect-[4/3]"
                                    src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=1000"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                            </div>
                        </div>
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

            {/* Tour Types Selection */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-12 animate-on-scroll is-visible">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">Choose the Tour That Works for You</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto animate-on-scroll delay-200 is-visible">
                        {[
                            { type: 'In-Person Tour' as TourType, icon: MapPin, desc: 'Walk through our classrooms, outdoor play areas, and common spaces.' },
                            { type: 'Virtual Tour' as TourType, icon: Video, desc: 'Join a live video walkthrough and ask questions from home.' },
                            { type: 'Open House Events' as TourType, icon: Calendar, desc: 'On select dates, we welcome multiple families for a group information session.' }
                        ].map(({ type, icon: Icon, desc }) => (
                            <button
                                key={type}
                                onClick={() => handleSelectTourType(type)}
                                className={`p-6 rounded-2xl text-left transition-all border-2 shadow-sm hover:shadow-md tour-type-btn ${selectedTourType === type ? 'bg-sky-50 border-sky-400 shadow-lg' : 'bg-white border-gray-200 hover:border-sky-300'
                                    }`}
                            >
                                <div className={`inline-flex p-3 rounded-full mb-4 icon-container ${selectedTourType === type ? 'bg-sky-400 text-white' : 'bg-gray-100 text-gray-500'
                                    }`}>
                                    <Icon size={28} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-2">{type}</h3>
                                <p className="text-gray-600">{desc}</p>
                                {selectedTourType === type && (
                                    <div className="mt-4 flex items-center gap-2 text-sky-600 font-semibold selected-badge">
                                        <Check size={20} />
                                        <span>Selected</span>
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* What Happens During a Tour */}
            <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-12 animate-on-scroll is-visible">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">What Happens During a Tour?</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            We want you to feel completely comfortable and informed. Here&apos;s what you can expect during your visit:
                        </p>
                    </div>
                    <div className="max-w-3xl mx-auto space-y-4 animate-on-scroll delay-200 is-visible">
                        {[
                            { icon: User, text: 'Meet our educators and staff.' },
                            { icon: Eye, text: 'See classrooms, play areas, nap spaces, and safety features.' },
                            { icon: BookOpen, text: 'Learn about our daily schedule, programs, and curriculum.' },
                            { icon: CircleHelp, text: 'Ask questions about fees, enrollment, and availability.' },
                            { icon: FileText, text: 'Receive a copy of our Parent Handbook and enrollment information.' }
                        ].map(({ icon: Icon, text }, idx) => (
                            <div key={idx} className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-yellow-400 flex items-start gap-4 hover:shadow-md transition-shadow">
                                <div className="bg-yellow-100 p-3 rounded-full text-yellow-600 flex-shrink-0">
                                    <Icon size={24} />
                                </div>
                                <p className="text-lg text-gray-700 pt-2">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tour Form Section */}
            <section id="tour-form" className="py-20 bg-gradient-to-b from-white to-gray-50">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="max-w-5xl mx-auto">
                        <div className="text-center mb-12 animate-on-scroll is-visible">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">Schedule Your Tour</h2>
                            <p className="text-lg text-gray-600">
                                Fill out a few details and we&apos;ll confirm your visit by email or phone.
                            </p>
                        </div>
                        <div className="flex flex-col lg:flex-row gap-8 animate-on-scroll delay-200 is-visible">
                            {/* Form */}
                            <div className="lg:w-2/3">
                                <form className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                                Parent/Guardian Name <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-none transition-colors"
                                                placeholder="Enter your full name"
                                                type="text"
                                                required
                                            />
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-bold text-gray-700 mb-2">
                                                    Email Address <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-none transition-colors"
                                                    placeholder="alexakerele24@gmail.com"
                                                    type="email"
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-bold text-gray-700 mb-2">
                                                    Phone Number <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-none transition-colors"
                                                    placeholder="+1(819) 593-7039"
                                                    type="tel"
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-bold text-gray-700 mb-2">
                                                    Child&apos;s Age <span className="text-red-500">*</span>
                                                </label>
                                                <select className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-none transition-colors bg-white" required>
                                                    <option value="">Select age range</option>
                                                    <option value="6months-1year">6 months - 1 year</option>
                                                    <option value="1-2years">1-2 years</option>
                                                    <option value="2-3years">2-3 years</option>
                                                    <option value="3-4years">3-4 years</option>
                                                    <option value="4-5years">4-5 years</option>
                                                    <option value="not-sure">Not sure yet</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-bold text-gray-700 mb-2">
                                                    Program of Interest <span className="text-red-500">*</span>
                                                </label>
                                                <select className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-none transition-colors bg-white" required>
                                                    <option value="">Select a program</option>
                                                    <option value="infant">Infant Care</option>
                                                    <option value="toddler">Toddler Program</option>
                                                    <option value="preschool">Preschool</option>
                                                    <option value="afterschool">After-School Care</option>
                                                    <option value="not-sure">Not sure yet</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-3">
                                                Preferred Tour Type <span className="text-red-500">*</span>
                                            </label>
                                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                                {['In-Person Tour', 'Virtual Tour', 'Open House Events'].map((type) => (
                                                    <button
                                                        key={type}
                                                        type="button"
                                                        className={`p-4 rounded-xl border-2 text-left transition-all ${selectedTourType === type ? 'bg-sky-50 border-sky-400 shadow-sm' : 'bg-white border-gray-200 hover:border-sky-300'
                                                            }`}
                                                        onClick={() => setSelectedTourType(type as TourType)}
                                                    >
                                                        <div className="flex items-center gap-2">
                                                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${selectedTourType === type ? 'border-sky-500 bg-sky-500' : 'border-gray-300'
                                                                }`}>
                                                                {selectedTourType === type && <div className="w-2 h-2 bg-white rounded-full"></div>}
                                                            </div>
                                                            <span className="font-semibold text-gray-800 text-sm">{type}</span>
                                                        </div>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-bold text-gray-700 mb-2">
                                                    Preferred Date <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    type="date"
                                                    min={new Date().toISOString().split('T')[0]}
                                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-none transition-colors"
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-bold text-gray-700 mb-3">Preferred Time Window</label>
                                                <div className="space-y-2">
                                                    {[
                                                        { value: 'morning', label: 'Morning (9-11 AM)' },
                                                        { value: 'afternoon', label: 'Afternoon (1-3 PM)' },
                                                        { value: 'either', label: 'Either' }
                                                    ].map((opt) => (
                                                        <label key={opt.value} className="flex items-center gap-3 cursor-pointer">
                                                            <input type="radio" name="timeWindow" value={opt.value} className="w-4 h-4 text-sky-500" defaultChecked={opt.value === 'morning'} />
                                                            <span className="text-gray-700">{opt.label}</span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-2">Additional Questions or Notes</label>
                                            <textarea
                                                rows={4}
                                                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-none transition-colors resize-none"
                                                placeholder="Let us know if you have any special requests or questions..."
                                            ></textarea>
                                        </div>
                                        <button
                                            type="submit"
                                            className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-lg font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                                        >
                                            Request Tour
                                        </button>
                                    </div>
                                </form>
                            </div>

                            {/* Sidebar Info */}
                            <div className="lg:w-1/3 space-y-6">
                                <div className="bg-sky-50 rounded-3xl p-6 border-2 border-sky-100 shadow-sm">
                                    <h3 className="text-xl font-bold text-gray-800 mb-4 font-heading flex items-center gap-2">
                                        <Clock className="text-sky-500" size={24} />
                                        Tour Availability
                                    </h3>
                                    <p className="text-gray-600 mb-6 text-sm">
                                        We typically schedule tours on weekdays during the morning and early afternoon. If you need a different time, let us know in your request.
                                    </p>
                                    <div className="space-y-4">
                                        <div className="bg-white p-4 rounded-xl">
                                            <h4 className="font-bold text-gray-800 mb-1">Weekday Tours</h4>
                                            <p className="text-sm text-gray-600">Mon–Fri, 9:00 AM – 1:00 PM</p>
                                        </div>
                                        <div className="bg-white p-4 rounded-xl">
                                            <h4 className="font-bold text-gray-800 mb-1">Flexible Options</h4>
                                            <p className="text-sm text-gray-600">Afternoon and early evening available by request</p>
                                        </div>
                                        <div className="bg-white p-4 rounded-xl">
                                            <h4 className="font-bold text-gray-800 mb-1">Open House Dates</h4>
                                            <p className="text-sm text-gray-600">Check Admissions page for group session dates</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-yellow-50 rounded-3xl p-6 border-2 border-yellow-100 shadow-sm">
                                    <h3 className="text-xl font-bold text-gray-800 mb-4 font-heading flex items-center gap-2">
                                        <CircleHelp className="text-yellow-600" size={24} />
                                        Need Help?
                                    </h3>
                                    <p className="text-gray-600 mb-4 text-sm">
                                        Have questions before booking? We&apos;re here to help!
                                    </p>
                                    <div className="space-y-3">
                                        <a href="tel:+18195937039" className="flex items-center gap-3 text-gray-700 hover:text-sky-500 transition-colors">
                                            <Phone size={18} />
                                            <span className="text-sm">+1(819) 593-7039</span>
                                        </a>
                                        <a href="mailto:alexakerele24@gmail.com" className="flex items-center gap-3 text-gray-700 hover:text-sky-500 transition-colors">
                                            <Mail size={18} />
                                            <span className="text-sm">alexakerele24@gmail.com</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tour FAQs */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-12 animate-on-scroll is-visible">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">Tour FAQs</h2>
                    </div>
                    <div className="max-w-3xl mx-auto space-y-4 animate-on-scroll delay-200 is-visible">
                        <ResourcesAccordion faqs={tourFaqs} defaultColor="gray" />
                    </div>
                </div>
            </section>

            {/* What Parents Are Saying */}
            <section className="py-20 bg-gradient-to-b from-yellow-50/30 to-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-12 animate-on-scroll is-visible">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">What Parents Are Saying</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12 animate-on-scroll delay-200 is-visible">
                        {/* Testimonial 1 */}
                        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border-t-4 border-yellow-400">
                            <div className="flex gap-1 mb-4">
                                {[1, 2, 3, 4, 5].map((s) => (
                                    <Star key={s} size={20} className="text-yellow-400 fill-current" />
                                ))}
                            </div>
                            <p className="text-gray-700 italic mb-4 text-lg leading-relaxed">
                                &quot;Our tour made the decision easy. The staff were warm, the kids were happy, and everything felt very organized.&quot;
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-lg font-bold text-gray-500">S</div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Sarah M.</h4>
                                    <p className="text-sm text-gray-500">Parent</p>
                                </div>
                            </div>
                        </div>
                        {/* Testimonial 2 */}
                        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border-t-4 border-yellow-400">
                            <div className="flex gap-1 mb-4">
                                {[1, 2, 3, 4, 5].map((s) => (
                                    <Star key={s} size={20} className="text-yellow-400 fill-current" />
                                ))}
                            </div>
                            <p className="text-gray-700 italic mb-4 text-lg leading-relaxed">
                                &quot;We felt immediately at peace seeing the safety measures and the way teachers interacted with the children.&quot;
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-lg font-bold text-gray-500">J</div>
                                <div>
                                    <h4 className="font-bold text-gray-900">James T.</h4>
                                    <p className="text-sm text-gray-500">Parent</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="text-center bg-sky-50 rounded-2xl p-6 max-w-3xl mx-auto border border-sky-100">
                        <p className="text-gray-700">
                            <span className="font-bold text-sky-600">Important:</span> All visitors are required to follow our health and safety guidelines during tours.
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-gradient-to-br from-sky-400 to-sky-500 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        alt="Daycare background"
                        className="w-full h-full object-cover"
                        src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=2000"
                    />
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <div className="animate-on-scroll is-visible">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 font-heading">
                            Ready to See Dammy&apos;s Daycare in Person?
                        </h2>
                        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                            We&apos;d love to welcome you in and show you why families trust us with their little ones.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => document.getElementById('tour-form')?.scrollIntoView({ behavior: 'smooth' })}
                                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-xl font-bold py-5 px-12 rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1"
                            >
                                Request a Tour
                            </button>
                            <Link
                                href="/admissions"
                                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border-2 border-white text-white text-xl font-bold py-5 px-12 rounded-full shadow-xl transition-all"
                            >
                                Learn About Admissions
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-300/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>
            </section>

        </main>
    );
}
