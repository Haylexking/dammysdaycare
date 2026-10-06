import type { Metadata } from 'next';
import Link from 'next/link';
import ProgramsDetail from '@/components/ProgramsDetail';
import { Star, ShieldCheck, Clock, Heart } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Our Programs',
    description: "Explore age-appropriate childcare programs at Dammy's Daycare: Infant Care, Toddler Program, Preschool, After-School Care, and Summer Camp in London, ON.",
};

export default function Programs() {
    return (
        <>
            <main>
                {/* Hero Section */}
                <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#5ABFF2]">
                    <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                    <div className="absolute bottom-10 right-10 w-64 h-64 bg-yellow-300/20 rounded-full blur-3xl"></div>
                    <div className="container mx-auto px-4 md:px-6 relative z-10">
                        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                            <div className="lg:w-1/2 text-center lg:text-left text-white">
                                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 font-heading animate-on-scroll is-visible">
                                    Explore Our Programs – <br />
                                    <span className="text-yellow-300">Tailored for Every Stage</span> of Your Child&apos;s Growth
                                </h1>
                                <p className="text-xl md:text-2xl mb-8 text-white/90 font-light animate-on-scroll delay-100 is-visible">
                                    From infants to school-age children, we offer age-appropriate programs designed to nurture growth, learning, and joy at every milestone.
                                </p>
                                <div className="flex justify-center lg:justify-start animate-on-scroll delay-200 is-visible">
                                    <Link
                                        href="/book-a-tour"
                                        className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-lg font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 inline-block"
                                    >
                                        Schedule a Visit
                                    </Link>
                                </div>
                            </div>
                            <div className="lg:w-1/2 relative">
                                <div className="relative rounded-3xl overflow-hidden border-8 border-white/30 shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500 animate-on-scroll delay-300 is-visible">
                                    <img
                                        alt="Children of different ages learning"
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

                {/* Intro Section */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="max-w-4xl mx-auto text-center animate-on-scroll is-visible">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 font-heading">
                                Age-Appropriate Programming for Every Child
                            </h2>
                            <p className="text-lg text-gray-600 leading-relaxed mb-8">
                                At Dammy&apos;s Daycare, we understand that every stage of childhood requires unique attention and care. Our programs are carefully designed to meet the developmental needs of children at each age, fostering growth through play-based learning, structured activities, and nurturing relationships.
                            </p>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                Whether your child is taking their first steps or preparing for kindergarten, we provide a safe, stimulating environment where they can explore, learn, and thrive. Scroll down to discover which program is the perfect fit for your child.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Programs Detail Section */}
                <section className="py-24 bg-gradient-to-b from-sky-50 to-yellow-50">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="text-center mb-16 animate-on-scroll is-visible">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">
                                Our Programs in Detail
                            </h2>
                            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                                Select a program below to learn more about how we support your child&apos;s development.
                            </p>
                        </div>

                        <ProgramsDetail />

                    </div>
                </section>

                {/* Why Choose Us Section */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="text-center mb-16 animate-on-scroll is-visible">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">
                                Why Choose Dammy&apos;s Daycare?
                            </h2>
                            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                                Our commitment to excellence sets us apart. Here&apos;s what makes us special.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 animate-on-scroll delay-200 is-visible">
                            <div className="bg-sky-50 p-8 rounded-2xl hover:shadow-lg transition-shadow border-t-4 border-sky-400">
                                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center text-sky-600 mb-6 mx-auto shadow-md">
                                    <Star size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-center text-gray-900 mb-3">Certified &amp; Qualified Staff</h3>
                                <p className="text-gray-600 text-center leading-relaxed">
                                    All caregivers have degrees in early childhood education and ongoing training.
                                </p>
                            </div>
                            <div className="bg-sky-50 p-8 rounded-2xl hover:shadow-lg transition-shadow border-t-4 border-sky-400">
                                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center text-sky-600 mb-6 mx-auto shadow-md">
                                    <ShieldCheck size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-center text-gray-900 mb-3">Safety First</h3>
                                <p className="text-gray-600 text-center leading-relaxed">
                                    Secure facility with monitored entry, CPR/First Aid certified staff, and strict protocols.
                                </p>
                            </div>
                            <div className="bg-sky-50 p-8 rounded-2xl hover:shadow-lg transition-shadow border-t-4 border-sky-400">
                                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center text-sky-600 mb-6 mx-auto shadow-md">
                                    <Clock size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-center text-gray-900 mb-3">Flexible Hours</h3>
                                <p className="text-gray-600 text-center leading-relaxed">
                                    Extended hours to accommodate working families with drop-off and pick-up flexibility.
                                </p>
                            </div>
                            <div className="bg-sky-50 p-8 rounded-2xl hover:shadow-lg transition-shadow border-t-4 border-sky-400">
                                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center text-sky-600 mb-6 mx-auto shadow-md">
                                    <Heart size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-center text-gray-900 mb-3">Experienced Caregivers</h3>
                                <p className="text-gray-600 text-center leading-relaxed">
                                    Our team has years of experience nurturing children through every developmental stage.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-24 bg-white relative overflow-hidden">
                    <div className="container mx-auto px-4 relative z-10 text-center">
                        <div className="animate-on-scroll is-visible">
                            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 font-heading">
                                Ready to Find the Perfect Program?
                            </h2>
                            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                                Schedule a tour today to see our programs in action and meet our dedicated team. We can&apos;t wait to welcome your family!
                            </p>
                            <Link
                                href="/book-a-tour"
                                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-xl font-bold py-5 px-12 rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 inline-block"
                            >
                                Book a Tour Now
                            </Link>
                        </div>
                    </div>
                    <div className="absolute top-0 left-0 w-64 h-64 bg-sky-100 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 opacity-60"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-100 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 opacity-60"></div>
                </section>
            </main>
        </>
    );
}
