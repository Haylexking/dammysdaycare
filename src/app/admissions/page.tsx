'use client';

import Link from 'next/link';
import { Baby, Users, FileText, Info, ClipboardList, Eye, FileCheck, DollarSign, PartyPopper, ArrowRight, Download, Calendar, CircleCheck, CircleAlert } from 'lucide-react';
import ResourcesAccordion, { FAQItem } from '@/components/ResourcesAccordion';

const admissionsFaqs: FAQItem[] = [
    {
        id: 'how-long',
        title: 'How long does the enrollment process take?',
        content: 'The enrollment process typically takes 1-2 weeks from initial inquiry to confirmed start date. We recommend starting at least 4-6 weeks before your desired start date to ensure availability.',
        theme: 'sky'
    },
    {
        id: 'waitlist',
        title: 'Is there a waitlist?',
        content: 'Yes, we often have a waitlist for certain age groups, especially infants. We encourage families to join the waitlist early. There is a small fee to join the waitlist which is credited towards your first month\'s tuition.',
        theme: 'sky'
    },
    {
        id: 'fees',
        title: 'What fees are due at registration?',
        content: 'A non-refundable registration fee is due upon enrollment confirmation. Additionally, a deposit equal to one week\'s tuition is required to secure your child\'s spot.',
        theme: 'sky'
    },
    {
        id: 'schedule-change',
        title: 'Can I change my child\'s schedule later?',
        content: 'Schedule changes are subject to availability and require a 2-week written notice. We try our best to accommodate changes but cannot guarantee availability for increased days.',
        theme: 'sky'
    }
];

export default function Admissions() {
    return (
        <main className="min-h-screen font-sans bg-white selection:bg-yellow-200 selection:text-gray-900">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 overflow-hidden bg-[#5ABFF2]">
                <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                <div className="absolute bottom-10 right-10 w-64 h-64 bg-yellow-300/20 rounded-full blur-3xl"></div>
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="text-center text-white max-w-4xl mx-auto">
                        <div className="inline-block mb-4 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
                            <span className="text-sm font-bold">Step 1 of 4 • Getting Started</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 font-heading">
                            Admissions &amp; Enrollment
                        </h1>
                        <p className="text-xl md:text-2xl mb-10 text-white/90 font-light max-w-3xl mx-auto">
                            Join the Dammy&apos;s Daycare family! We&apos;re excited to welcome your child into a safe, nurturing environment where they&apos;ll learn, grow, and thrive.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="#enrollment-form"
                                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-lg font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 inline-block"
                            >
                                Start Enrollment
                            </Link>
                            <Link
                                href="/book-a-tour"
                                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border-2 border-white text-white text-lg font-bold py-4 px-8 rounded-full shadow-lg transition-all inline-block"
                            >
                                Book a Tour First
                            </Link>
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

            {/* Eligibility & Age Groups */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-12 animate-on-scroll is-visible">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">
                            Eligibility &amp; Age Groups
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            We offer specialized programs tailored to each developmental stage
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        {[
                            { title: 'Infants', age: '6-12 months', desc: 'Gentle care and nurturing environment for your baby\'s crucial first year.', Icon: Baby },
                            { title: 'Toddlers', age: '1-2 years', desc: 'Active exploration and learning through play for curious toddlers.', Icon: Users },
                            { title: 'Preschool', age: '3-5 years', desc: 'Kindergarten readiness with structured learning and social development.', Icon: FileText }
                        ].map((program, idx) => (
                            <div key={idx} className="bg-gradient-to-br from-sky-50 to-white border-2 border-sky-100 rounded-2xl p-6 hover:shadow-lg transition-shadow animate-on-scroll delay-100 is-visible">
                                <div className="bg-sky-400 w-16 h-16 rounded-full flex items-center justify-center text-white mb-4">
                                    <program.Icon size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-2 font-heading">{program.title}</h3>
                                <div className="inline-block bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-bold mb-4">{program.age}</div>
                                <p className="text-gray-600">{program.desc}</p>
                            </div>
                        ))}
                    </div>
                    <div className="bg-blue-50 border-l-4 border-sky-400 p-4 rounded-lg flex items-start gap-3 animate-on-scroll is-visible">
                        <Info className="text-sky-500 flex-shrink-0 mt-1" size={20} />
                        <p className="text-gray-700">
                            <strong>Note:</strong> Availability varies by age group and schedule. We&apos;ll confirm availability during the enrollment process.
                        </p>
                    </div>
                </div>
            </section>

            {/* Enrollment Process */}
            <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-16 animate-on-scroll is-visible">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">Enrollment Process</h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Simple steps to get your child started at Dammy&apos;s Daycare</p>
                    </div>
                    <div className="max-w-4xl mx-auto">
                        {[
                            { title: 'Submit Enrollment Inquiry', desc: 'Fill out our quick inquiry form below to start the process.', Icon: ClipboardList },
                            { title: 'Schedule a Tour', desc: 'Visit our facility and meet our caring staff in person.', Icon: Eye },
                            { title: 'Complete Forms & Documentation', desc: 'Submit required paperwork including health records and emergency contacts.', Icon: FileCheck },
                            { title: 'Confirm Start Date & Fees', desc: 'Finalize enrollment details and make initial payment.', Icon: DollarSign },
                            { title: 'Welcome to Dammy\'s Daycare', desc: 'Begin your child\'s journey with us! We\'ll make the transition smooth.', Icon: PartyPopper }
                        ].map((step, idx, arr) => (
                            <div key={idx} className="relative flex gap-6 mb-8 last:mb-0 animate-on-scroll is-visible">
                                {idx !== arr.length - 1 && (
                                    <div className="absolute left-8 top-20 w-0.5 h-full bg-sky-200 -z-10"></div>
                                )}
                                <div className="flex-shrink-0">
                                    <div className="w-16 h-16 bg-gradient-to-br from-sky-400 to-sky-500 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                                        {idx + 1}
                                    </div>
                                </div>
                                <div className="flex-1 bg-white border-2 border-gray-100 rounded-xl p-6 hover:border-sky-200 hover:shadow-md transition-all">
                                    <div className="flex items-start gap-4">
                                        <div className="bg-yellow-100 p-3 rounded-lg text-yellow-600 flex-shrink-0">
                                            <step.Icon size={24} />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-xl font-bold text-gray-800 mb-2">{step.title}</h3>
                                            <p className="text-gray-600">{step.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                        <div className="text-center mt-12 animate-on-scroll is-visible">
                            <Link
                                href="#enrollment-form"
                                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-lg font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 inline-flex items-center gap-2"
                            >
                                Start with Step 1 <ArrowRight size={20} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Fees & Schedule Overview */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-12 animate-on-scroll is-visible">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">Fees &amp; Schedule Overview</h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Transparent pricing for quality care</p>
                    </div>
                    <div className="max-w-5xl mx-auto bg-white border-2 border-gray-200 rounded-2xl overflow-hidden shadow-lg mb-8 animate-on-scroll delay-100 is-visible">
                        <div className="bg-sky-400 text-white grid grid-cols-1 md:grid-cols-3 gap-4 p-6 font-bold">
                            <div>Program / Age Group</div>
                            <div>Schedule Types</div>
                            <div>Fee Range</div>
                        </div>
                        {[
                            { group: 'Infants (6-12 months)', types: ['Full-time', 'Part-time'], fee: '$275 - $320/week' },
                            { group: 'Toddlers (1-2 years)', types: ['Full-time', 'Part-time'], fee: '$240 - $285/week' },
                            { group: 'Preschool (3-5 years)', types: ['Full-time', 'Part-time', 'Half-day'], fee: '$210 - $260/week' },
                        ].map((row, idx) => (
                            <div key={idx} className={`grid grid-cols-1 md:grid-cols-3 gap-4 p-6 border-b border-gray-200 last:border-b-0 ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                                <div className="font-bold text-gray-800">{row.group}</div>
                                <div className="flex flex-wrap gap-2 text-gray-600">
                                    {row.types.map((type) => (
                                        <span key={type} className="inline-block bg-sky-100 text-sky-700 px-2 py-1 rounded text-sm mb-1">{type}</span>
                                    ))}
                                </div>
                                <div className="text-lg font-bold text-sky-600">{row.fee}</div>
                            </div>
                        ))}
                    </div>
                    <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-4 items-center justify-between animate-on-scroll delay-200 is-visible">
                        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg flex items-start gap-3 flex-1">
                            <Info className="text-yellow-600 flex-shrink-0 mt-1" size={20} />
                            <p className="text-gray-700 text-sm">
                                <strong>Sibling Discount:</strong> Receive 10% off for second child and 15% off for third+ children enrolled simultaneously. Subsidies accepted.
                            </p>
                        </div>
                        <Link
                            href="#enrollment-form"
                            className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-6 rounded-full transition-colors shadow-md flex items-center gap-2 whitespace-nowrap inline-block"
                        >
                            <Download size={20} className="inline mr-2" />
                            Request Full Fee Guide
                        </Link>
                    </div>
                </div>
            </section>

            {/* Important Dates */}
            <section className="py-20 bg-gradient-to-b from-sky-50 to-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-12 animate-on-scroll is-visible">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">Important Dates &amp; Calendar</h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Mark your calendar for these key enrollment dates</p>
                    </div>
                    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                            { title: 'Next Enrollment Cycle Opens', date: 'March 1, 2026', Icon: Calendar, theme: 'sky' as const },
                            { title: 'Open House / Tour Day', date: 'March 15, 2026', Icon: Eye, theme: 'purple' as const },
                            { title: 'Spring Term Start Date', date: 'April 1, 2026', Icon: CircleCheck, theme: 'green' as const },
                            { title: 'Holiday Closure - Victoria Day', date: 'May 18, 2026', Icon: CircleAlert, theme: 'orange' as const }
                        ].map((event, idx) => {
                            const themeStyles = {
                                sky: { card: 'border-sky-200 bg-sky-50', icon: 'text-sky-500' },
                                purple: { card: 'border-purple-200 bg-purple-50', icon: 'text-purple-500' },
                                green: { card: 'border-green-200 bg-green-50', icon: 'text-green-500' },
                                orange: { card: 'border-orange-200 bg-orange-50', icon: 'text-orange-500' }
                            }[event.theme];

                            return (
                                <div key={idx} className={`border-2 rounded-xl p-6 hover:shadow-md transition-shadow animate-on-scroll is-visible ${themeStyles.card}`}>
                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0 bg-white p-3 rounded-lg shadow-sm">
                                            <event.Icon size={20} className={themeStyles.icon} />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-lg font-bold text-gray-800 mb-2">{event.title}</h3>
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Calendar size={16} />
                                                <span className="font-medium">{event.date}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Enrollment Inquiry Form */}
            <section id="enrollment-form" className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-12 animate-on-scroll is-visible">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">Enrollment Inquiry Form</h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Start your enrollment journey by telling us about your family</p>
                    </div>
                    <div className="max-w-3xl mx-auto animate-on-scroll delay-100 is-visible">
                        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 md:p-10 shadow-xl">
                            <form className="space-y-6">
                                <div>
                                    <label className="block text-gray-700 font-bold mb-2">
                                        Parent/Guardian Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        required
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-400 focus:outline-none transition-colors"
                                        placeholder="John Smith"
                                        type="text"
                                        name="parentName"
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-700 font-bold mb-2">
                                            Email <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            required
                                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-400 focus:outline-none transition-colors"
                                            placeholder="alexakerele24@gmail.com"
                                            type="email"
                                            name="email"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-bold mb-2">
                                            Phone Number <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            required
                                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-400 focus:outline-none transition-colors"
                                            placeholder="+1(819) 593-7039"
                                            type="tel"
                                            name="phone"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-bold mb-2">
                                        Child&apos;s Name <span className="text-gray-400 text-sm">(Optional)</span>
                                    </label>
                                    <input
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-400 focus:outline-none transition-colors"
                                        placeholder="Emily Smith"
                                        type="text"
                                        name="childName"
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-700 font-bold mb-2">
                                            Child&apos;s Age / Date of Birth <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            name="childAge"
                                            required
                                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-400 focus:outline-none transition-colors"
                                        >
                                            <option value="">Select age...</option>
                                            <option value="6-12 months">6-12 months</option>
                                            <option value="1-2 years">1-2 years</option>
                                            <option value="3-4 years">3-4 years</option>
                                            <option value="5+ years">5+ years</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-bold mb-2">
                                            Program Interested In <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            name="program"
                                            required
                                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-400 focus:outline-none transition-colors"
                                        >
                                            <option value="">Select program...</option>
                                            <option value="Infant Care">Infant Care</option>
                                            <option value="Toddler Program">Toddler Program</option>
                                            <option value="Preschool">Preschool</option>
                                            <option value="After-School Care">After-School Care</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-700 font-bold mb-2">
                                            Preferred Start Date <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            required
                                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-400 focus:outline-none transition-colors"
                                            type="date"
                                            name="startDate"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 font-bold mb-2">
                                            Preferred Schedule <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            name="schedule"
                                            required
                                            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-400 focus:outline-none transition-colors"
                                        >
                                            <option value="">Select schedule...</option>
                                            <option value="Full-time">Full-time (5 days/week)</option>
                                            <option value="Part-time">Part-time (3 days/week)</option>
                                            <option value="Half-day">Half-day</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-bold mb-2">How did you hear about us?</label>
                                    <select
                                        name="hearAbout"
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-400 focus:outline-none transition-colors"
                                    >
                                        <option value="">Select option...</option>
                                        <option value="Google Search">Google Search</option>
                                        <option value="Social Media">Social Media</option>
                                        <option value="Friend/Family">Friend/Family Referral</option>
                                        <option value="Local Community">Local Community</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-bold mb-2">Message / Questions</label>
                                    <textarea
                                        name="message"
                                        rows={4}
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sky-400 focus:outline-none transition-colors resize-none"
                                        placeholder="Tell us more about your needs or any questions you have..."
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-[#F8C537] hover:bg-yellow-500 text-gray-900 text-lg font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="lucide lucide-send"
                                    >
                                        <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"></path>
                                        <path d="m21.854 2.147-10.94 10.939"></path>
                                    </svg>
                                    Submit Enrollment Inquiry
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Admissions FAQs */}
            <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-12 animate-on-scroll is-visible">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">Admissions FAQs</h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Common questions about our enrollment process</p>
                    </div>
                    <div className="max-w-3xl mx-auto space-y-4">
                        <ResourcesAccordion faqs={admissionsFaqs} defaultColor="sky" />
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto animate-on-scroll is-visible">
                        <div className="bg-gradient-to-br from-sky-50 to-yellow-50 rounded-3xl p-8 md:p-12 mb-12 border-2 border-sky-100">
                            <div className="flex justify-center mb-4">
                                <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map((s) => (
                                        <svg key={s} className="w-6 h-6 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"></path>
                                        </svg>
                                    ))}
                                </div>
                            </div>
                            <p className="text-xl text-gray-700 italic text-center mb-6 font-light">
                                &quot;The enrollment process was so smooth and welcoming. From the first tour to our son&apos;s first day, the staff made us feel like family. We couldn&apos;t be happier with our choice!&quot;
                            </p>
                            <div className="text-center">
                                <p className="font-bold text-gray-800">Jennifer Martinez</p>
                                <p className="text-sky-500">Parent of Toddler</p>
                            </div>
                        </div>
                        <div className="text-center">
                            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 font-heading">Still Have Questions?</h2>
                            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                                We&apos;re here to help! Book a personalized tour or reach out to our admissions team to learn more about how Dammy&apos;s Daycare can support your family.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/book-a-tour"
                                    className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-xl font-bold py-5 px-12 rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 inline-block"
                                >
                                    Book a Tour
                                </Link>
                                <Link
                                    href="/contact"
                                    className="bg-sky-500 hover:bg-sky-600 text-white text-xl font-bold py-5 px-12 rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 inline-block"
                                >
                                    Contact Us
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="absolute top-0 left-0 w-64 h-64 bg-sky-100 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 opacity-60"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-100 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 opacity-60"></div>
            </section>
        </main>
    );
}
