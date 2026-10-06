'use client';

import Link from 'next/link';
import { Download, Eye, Apple, CalendarDays, Lock, Shield, Thermometer, Sparkles, CircleAlert, FileText, BookOpen, Heart, CircleCheckBig, Users, Bell, MessageCircle, Phone, Mail, Send, Clock } from 'lucide-react';
import ScheduleTabs from '@/components/ScheduleTabs';
import ResourcesAccordion, { FAQItem } from '@/components/ResourcesAccordion';

const parentFaqs: FAQItem[] = [
    {
        id: 'hours',
        title: 'What are your hours of operation?',
        icon: Clock,
        content: 'We are open Monday through Friday from 7:00 AM to 6:00 PM. We are closed on major holidays. Extended hours may be available upon request for an additional fee.',
        theme: 'sky'
    },
    {
        id: 'enrollment',
        title: 'How do I enroll my child?',
        icon: FileText,
        content: 'Enrollment begins with a center tour. After the tour, you can submit an application form along with the non-refundable registration fee. Once accepted, we will provide you with the full enrollment packet.',
        theme: 'sky'
    },
    {
        id: 'sick',
        title: 'What is your sick child policy?',
        icon: Thermometer,
        content: 'Children must be symptom-free and fever-free (without medication) for 24 hours before returning to the center. If a child becomes ill during the day, parents will be contacted immediately for pick-up.',
        theme: 'sky'
    },
    {
        id: 'parttime',
        title: 'Do you offer part-time enrollment?',
        icon: CalendarDays,
        content: 'Yes, we offer 2-day, 3-day, and 5-day programs depending on availability. Half-day options are also available for our preschool program.',
        theme: 'sky'
    },
    {
        id: 'bring',
        title: 'What should my child bring each day?',
        icon: Users,
        content: 'Please provide at least two complete changes of clothes, comfort items for nap time (blanket/stuffed animal), and any necessary diapers/wipes. All items should be clearly labeled with your child\'s name.',
        theme: 'sky'
    },
    {
        id: 'communication',
        title: 'How do you communicate with parents?',
        icon: Bell,
        content: 'We use a parent communication app to provide daily updates, photos, and messages. You will also receive our monthly newsletter, and we schedule formal parent-teacher conferences twice a year.',
        theme: 'sky'
    }
];

export default function ParentResources() {
    return (
        <main>
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 overflow-hidden bg-[#5ABFF2]">
                <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                <div className="absolute bottom-10 right-10 w-64 h-64 bg-yellow-300/20 rounded-full blur-3xl"></div>
                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center text-white">
                    <div className="animate-on-scroll is-visible">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 font-heading">
                            Everything You Need as a<br />
                            <span className="text-yellow-300">Dammy&apos;s Daycare Parent</span>
                        </h1>
                        <p className="text-xl md:text-2xl mb-8 text-white/90 font-light max-w-4xl mx-auto">
                            Daily routines, nutrition plans, health &amp; safety guidelines, and answers to your most important questions—all in one place.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="#downloads"
                                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-lg font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
                            >
                                <Download size={20} />
                                Download Parent Handbook
                            </Link>
                            <Link
                                href="#faq"
                                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border-2 border-white text-white text-lg font-bold py-4 px-8 rounded-full shadow-lg transition-all flex items-center justify-center gap-2"
                            >
                                <Eye size={20} />
                                View FAQs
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

            {/* Daily Schedule Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-12 animate-on-scroll is-visible">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">
                            A Day at Dammy&apos;s Daycare
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Our balanced schedule provides structure while allowing flexibility for each child&apos;s unique needs. Here&apos;s what a typical day looks like for each age group.
                        </p>
                    </div>

                    <ScheduleTabs />
                </div>
            </section>

            {/* Nutrition Section */}
            <section className="py-20 bg-gradient-to-b from-white to-yellow-50/30">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex flex-col lg:flex-row items-center gap-12">
                        <div className="lg:w-1/2 animate-on-scroll is-visible">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 font-heading">
                                Nutritious Meals for Growing Kids
                            </h2>
                            <p className="text-lg text-gray-600 mb-6">
                                We believe healthy eating habits start early. Our meals are prepared fresh daily with wholesome ingredients, and we accommodate all dietary restrictions and allergies.
                            </p>
                            <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
                                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <Apple className="text-green-500" size={24} />
                                    Our Nutrition Approach
                                </h3>
                                <ul className="space-y-3">
                                    {[
                                        'Fresh, locally-sourced produce when available',
                                        'Low-sugar, whole grain options',
                                        'Dairy alternatives for lactose-intolerant children',
                                        'Nut-free facility with allergy monitoring',
                                        'Family-style dining to encourage social skills',
                                        'No artificial colors, flavors, or preservatives'
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-gray-700">
                                            <CircleCheckBig className="text-green-500 flex-shrink-0 mt-0.5" size={20} />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <Link
                                href="#downloads"
                                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-6 rounded-full transition-all flex items-center gap-2 w-max"
                            >
                                <Download size={20} />
                                Download Sample Menu (PDF)
                            </Link>
                        </div>
                        <div className="lg:w-1/2 animate-on-scroll is-visible">
                            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                                <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-4">
                                    <h3 className="text-xl font-bold text-gray-900 text-center">Sample Weekly Menu</h3>
                                </div>
                                <div className="p-6">
                                    <div className="space-y-4 text-sm">
                                        {[
                                            { day: 'Monday', b: 'Oatmeal with Berries', l: 'Turkey & Veggie Wraps', s: 'Apple Slices & Cheese' },
                                            { day: 'Tuesday', b: 'Scrambled Eggs & Toast', l: 'Pasta with Marinara', s: 'Yogurt & Granola' },
                                            { day: 'Wednesday', b: 'Pancakes & Fruit', l: 'Grilled Chicken & Rice', s: 'Crackers & Hummus' },
                                            { day: 'Thursday', b: 'Yogurt Parfait', l: 'Veggie Quesadillas', s: 'Banana & Peanut Butter' },
                                            { day: 'Friday', b: 'French Toast', l: 'Mini Pizza & Salad', s: 'Trail Mix & Fruit' }
                                        ].map((menu) => (
                                            <div key={menu.day} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                                                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                                                    <CalendarDays className="text-sky-500" size={18} />
                                                    {menu.day}
                                                </h4>
                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                                    <div>
                                                        <span className="text-gray-500 font-semibold">Breakfast:</span>
                                                        <p className="text-gray-700">{menu.b}</p>
                                                    </div>
                                                    <div>
                                                        <span className="text-gray-500 font-semibold">Lunch:</span>
                                                        <p className="text-gray-700">{menu.l}</p>
                                                    </div>
                                                    <div>
                                                        <span className="text-gray-500 font-semibold">Snack:</span>
                                                        <p className="text-gray-700">{menu.s}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Health & Safety Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-12 animate-on-scroll is-visible">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">
                            Health &amp; Safety First
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Your child&apos;s wellbeing is our highest priority. We maintain rigorous safety protocols and health standards to give you complete peace of mind.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                        {/* Safety Items */}
                        <div className="bg-gradient-to-br from-sky-50 to-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow animate-on-scroll delay-100 is-visible">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="bg-sky-400 p-3 rounded-full text-white">
                                    <Lock size={28} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">Security &amp; Pick-Up</h3>
                                    <p className="text-sm text-gray-600">Your child&apos;s safety starts at our door</p>
                                </div>
                            </div>
                            <ul className="space-y-2">
                                {[
                                    'Secure entry system with keycard access',
                                    'Video surveillance throughout facility',
                                    'Authorized pick-up list strictly enforced',
                                    'ID verification required at all times',
                                    'Sign-in/out system for all visitors'
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-2 text-gray-700">
                                        <Shield className="text-sky-500 flex-shrink-0 mt-0.5" size={16} />
                                        <span className="text-sm">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-gradient-to-br from-sky-50 to-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow animate-on-scroll delay-100 is-visible">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="bg-sky-400 p-3 rounded-full text-white">
                                    <Thermometer size={28} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">Health &amp; Illness Policy</h3>
                                    <p className="text-sm text-gray-600">Keeping everyone healthy and safe</p>
                                </div>
                            </div>
                            <ul className="space-y-2">
                                {[
                                    'Children must be fever-free for 24 hours before return',
                                    'Daily health checks upon arrival',
                                    'Immediate parent notification if child becomes ill',
                                    'Medication administration with written consent only',
                                    'Allergy action plans on file and posted'
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-2 text-gray-700">
                                        <Shield className="text-sky-500 flex-shrink-0 mt-0.5" size={16} />
                                        <span className="text-sm">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-gradient-to-br from-sky-50 to-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow animate-on-scroll delay-100 is-visible">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="bg-sky-400 p-3 rounded-full text-white">
                                    <Sparkles size={28} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">Cleanliness &amp; Sanitation</h3>
                                    <p className="text-sm text-gray-600">Hospital-grade cleaning protocols</p>
                                </div>
                            </div>
                            <ul className="space-y-2">
                                {[
                                    'Toys sanitized daily and between uses',
                                    'Deep cleaning of all areas nightly',
                                    'Hand washing encouraged before meals and after play',
                                    'Air purification systems in all rooms',
                                    'Separate diapering and food preparation areas'
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-2 text-gray-700">
                                        <Shield className="text-sky-500 flex-shrink-0 mt-0.5" size={16} />
                                        <span className="text-sm">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-gradient-to-br from-sky-50 to-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow animate-on-scroll delay-100 is-visible">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="bg-sky-400 p-3 rounded-full text-white">
                                    <CircleAlert size={28} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">Emergency Preparedness</h3>
                                    <p className="text-sm text-gray-600">Ready for any situation</p>
                                </div>
                            </div>
                            <ul className="space-y-2">
                                {[
                                    'All staff CPR and First Aid certified',
                                    'Monthly fire and emergency drills',
                                    'Emergency contact information updated quarterly',
                                    'Backup generator and emergency supplies on-site',
                                    'Direct line to local emergency services'
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-2 text-gray-700">
                                        <Shield className="text-sky-500 flex-shrink-0 mt-0.5" size={16} />
                                        <span className="text-sm">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <div className="text-center">
                        <Link
                            href="#downloads"
                            className="inline-flex items-center gap-2 text-sky-500 font-bold hover:text-sky-600 transition-colors group"
                        >
                            View Full Health &amp; Safety Policy (PDF)
                            <Download className="group-hover:translate-y-1 transition-transform" size={20} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section id="faq" className="py-20 bg-sky-50">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-12 animate-on-scroll is-visible">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Find quick answers to common questions about enrollment, policies, and daily operations.
                        </p>
                    </div>
                    <div className="max-w-4xl mx-auto space-y-4">
                        <ResourcesAccordion faqs={parentFaqs} defaultColor="sky" />
                    </div>
                </div>
            </section>

            {/* Downloads & Forms Section */}
            <section id="downloads" className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-12 animate-on-scroll is-visible">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">
                            Downloads &amp; Forms
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Access all the documents you need in one convenient location. All forms are available in PDF format.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { title: 'Parent Handbook', desc: 'Complete guide to policies, procedures, and programs', Icon: BookOpen },
                            { title: 'Enrollment Form', desc: 'Registration and child information packet', Icon: FileText },
                            { title: 'Medical & Allergy Form', desc: 'Health history and emergency medical information', Icon: Heart },
                            { title: 'Pick-up Authorization', desc: 'Authorized contacts for child release', Icon: Users },
                            { title: 'Policy Agreement', desc: 'Acknowledgment of center policies and procedures', Icon: CircleCheckBig }
                        ].map((form, i) => (
                            <div key={i} className="bg-gradient-to-br from-yellow-50 to-white border-2 border-yellow-100 rounded-2xl p-6 hover:shadow-lg transition-all hover:border-yellow-300 animate-on-scroll delay-100 is-visible">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="bg-yellow-400 p-3 rounded-xl text-gray-900">
                                        <form.Icon size={28} />
                                    </div>
                                    <FileText className="text-gray-300" size={40} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{form.title}</h3>
                                <p className="text-gray-600 text-sm mb-6">{form.desc}</p>
                                <Link
                                    href="/contact"
                                    className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
                                >
                                    <Download size={18} />
                                    Request PDF Copy
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="py-20 bg-[#5ABFF2] relative overflow-hidden">
                <div className="absolute top-10 right-10 w-64 h-64 bg-yellow-300/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="max-w-3xl mx-auto text-center text-white animate-on-scroll is-visible">
                        <div className="bg-white/20 backdrop-blur-sm inline-block p-4 rounded-full mb-6">
                            <Mail size={48} />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
                            Stay Connected With Dammy&apos;s Daycare
                        </h2>
                        <p className="text-xl mb-8 text-white/90">
                            Subscribe to receive monthly newsletters with parenting tips, center updates, and upcoming events.
                        </p>
                        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl animate-on-scroll delay-200 is-visible">
                            <div className="flex flex-col sm:flex-row gap-4 mb-4">
                                <input
                                    placeholder="Enter your email address"
                                    className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-sky-400 outline-none transition-colors text-gray-900"
                                    type="email"
                                />
                                <select className="px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-sky-400 outline-none transition-colors text-gray-900 bg-white">
                                    <option value="">Child&apos;s Age Group (Optional)</option>
                                    <option value="infant">Infant (6-12 months)</option>
                                    <option value="toddler">Toddler (1-2 years)</option>
                                    <option value="preschool">Preschool (3-4 years)</option>
                                    <option value="afterschool">After-School (5-12 years)</option>
                                </select>
                            </div>
                            <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-md">
                                <Send size={20} />
                                Subscribe to Parent Updates
                            </button>
                            <p className="text-sm text-gray-500 mt-4">We respect your privacy. Unsubscribe anytime.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6 text-center animate-on-scroll is-visible">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 font-heading">
                        Have More Questions?
                    </h2>
                    <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                        Our team is always here to support you. Reach out to us anytime via phone, email, or stop by the front desk.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/contact"
                            className="bg-sky-400 hover:bg-sky-500 text-white text-lg font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
                        >
                            <MessageCircle size={20} />
                            Contact Us
                        </Link>
                        <a
                            href="tel:+18195937039"
                            className="bg-white hover:bg-gray-50 border-2 border-gray-200 text-gray-800 text-lg font-bold py-4 px-8 rounded-full shadow-lg transition-all flex items-center justify-center gap-2"
                        >
                            <Phone size={20} />
                            Call +1(819) 593-7039
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
}
