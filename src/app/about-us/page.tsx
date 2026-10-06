import type { Metadata } from 'next';
import Link from 'next/link';
import { Star, ShieldCheck, BookOpen, Heart, Users } from 'lucide-react';

export const metadata: Metadata = {
    title: 'About Us',
    description: "Learn about Dammy's Daycare mission, our dedicated team, and our commitment to safety and early childhood education in London, Ontario.",
};

export default function AboutUs() {
    return (
        <>
            <main>
                {/* Hero Section */}
                <section className="relative pt-32 pb-32 lg:pt-48 lg:pb-48 overflow-hidden bg-[#5ABFF2]">
                    <div className="container mx-auto px-4 md:px-6 relative z-10">
                        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                            <div className="lg:w-1/2 text-center lg:text-left text-white">
                                <h1
                                    className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 font-heading animate-on-scroll is-visible"
                                >
                                    Our Mission: <br />
                                    <span className="text-yellow-300">Nurturing Growth</span> and Learning Every Day
                                </h1>
                                <p
                                    className="text-xl md:text-2xl mb-8 text-white/90 font-light animate-on-scroll delay-100 is-visible"
                                >
                                    At Dammy&apos;s Daycare, we focus on providing a safe, stimulating, and loving environment for every child.
                                </p>
                                <div
                                    className="flex justify-center lg:justify-start animate-on-scroll delay-200 is-visible"
                                >
                                    <Link
                                        href="#team"
                                        className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-lg font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 inline-block"
                                    >
                                        Meet Our Team
                                    </Link>
                                </div>
                            </div>
                            <div className="lg:w-1/2 relative animate-on-scroll delay-300 is-visible">
                                <div className="relative rounded-3xl overflow-hidden border-8 border-white/30 shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                                    <img
                                        alt="Staff and children"
                                        className="w-full h-full object-cover aspect-[4/3]"
                                        src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=1000"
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
                            className="relative block h-16 sm:h-24 w-full fill-yellow-400"
                        >
                            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
                        </svg>
                    </div>
                </section>

                {/* Mission Section */}
                <section className="py-20 bg-yellow-400">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="flex flex-col lg:flex-row items-center gap-16">
                            <div className="lg:w-1/2">
                                <img
                                    className="rounded-3xl shadow-xl w-full object-cover transform -rotate-1 hover:rotate-0 transition-transform duration-500 animate-on-scroll is-visible"
                                    alt="Kids learning"
                                    src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=800"
                                />
                            </div>
                            <div className="lg:w-1/2 animate-on-scroll delay-200 is-visible">
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-heading">
                                    Our Mission
                                </h2>
                                <p className="text-xl text-gray-800 mb-8 leading-relaxed">
                                    Dammy&apos;s Daycare is committed to providing children with the building blocks they need to grow intellectually, socially, and emotionally in a nurturing, safe, and fun environment. We believe in fostering creativity, exploration, and learning through play.
                                </p>
                                <Link
                                    href="/programs"
                                    className="bg-white hover:bg-sky-50 text-sky-600 text-lg font-bold py-3 px-8 rounded-full shadow-md hover:shadow-lg transition-all inline-block"
                                >
                                    Explore Our Programs
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Our Story Section */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 md:px-6 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 font-heading animate-on-scroll is-visible">
                            Our Story
                        </h2>
                        <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-16 leading-relaxed animate-on-scroll delay-100 is-visible">
                            Founded in 2015, Dammy&apos;s Daycare was born out of a passion for early childhood education. We understand the importance of those first few years in a child&apos;s development, and we strive to provide a place where children can thrive and parents feel confident in their care.
                        </p>
                        <div className="relative animate-on-scroll delay-200 is-visible">
                            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-sky-100 hidden md:block"></div>
                            <div className="flex flex-col gap-12">
                                {/* 2015 */}
                                <div className="flex flex-col md:flex-row items-center gap-8">
                                    <div className="md:w-1/2 flex justify-center md:justify-end text-right px-8">
                                        <div className="w-full">
                                            <span className="inline-block py-1 px-4 bg-sky-100 text-sky-600 font-bold rounded-full mb-2">
                                                2015
                                            </span>
                                            <h3 className="text-2xl font-bold text-gray-800 mb-2">A Humble Beginning</h3>
                                            <p className="text-gray-600">
                                                Dammy&apos;s Daycare was founded in a small home setting with a passion for providing quality care to local families.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="relative z-10">
                                        <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                                            <Star size={20} className="text-gray-900" />
                                        </div>
                                    </div>
                                    <div className="md:w-1/2 px-8 hidden md:block"></div>
                                </div>

                                {/* 2018 */}
                                <div className="flex flex-col md:flex-row items-center gap-8 md:flex-row-reverse">
                                    <div className="md:w-1/2 flex justify-center md:justify-end text-right px-8">
                                        <div className="md:text-left md:justify-start w-full">
                                            <span className="inline-block py-1 px-4 bg-sky-100 text-sky-600 font-bold rounded-full mb-2">
                                                2018
                                            </span>
                                            <h3 className="text-2xl font-bold text-gray-800 mb-2">Expanding Our Family</h3>
                                            <p className="text-gray-600">
                                                We moved to our current facility, allowing us to welcome more children and introduce structured age-specific programs.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="relative z-10">
                                        <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                                            <Star size={20} className="text-gray-900" />
                                        </div>
                                    </div>
                                    <div className="md:w-1/2 px-8 hidden md:block"></div>
                                </div>

                                {/* 2023 */}
                                <div className="flex flex-col md:flex-row items-center gap-8">
                                    <div className="md:w-1/2 flex justify-center md:justify-end text-right px-8">
                                        <div className="w-full">
                                            <span className="inline-block py-1 px-4 bg-sky-100 text-sky-600 font-bold rounded-full mb-2">
                                                2023
                                            </span>
                                            <h3 className="text-2xl font-bold text-gray-800 mb-2">Award Winning Care</h3>
                                            <p className="text-gray-600">
                                                Recognized as the &quot;Best Local Daycare&quot; by the community for our commitment to safety and education.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="relative z-10">
                                        <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                                            <Star size={20} className="text-gray-900" />
                                        </div>
                                    </div>
                                    <div className="md:w-1/2 px-8 hidden md:block"></div>
                                </div>
                            </div>
                        </div>
                        <div className="mt-16 animate-on-scroll delay-300 is-visible">
                            <Link
                                href="/book-a-tour"
                                className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-8 rounded-full shadow-md transition-all inline-block"
                            >
                                Book a Tour to See Us in Action
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Core Values Section */}
                <section className="py-20 bg-sky-50">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="text-center mb-16 animate-on-scroll is-visible">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">
                                Our Core Values
                            </h2>
                            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                                These principles guide everything we do, ensuring your child receives the highest quality of care and education.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 animate-on-scroll delay-200 is-visible">
                            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-yellow-400">
                                <div className="bg-sky-100 w-16 h-16 rounded-full flex items-center justify-center text-sky-600 mb-6 mx-auto">
                                    <ShieldCheck size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-center text-gray-900 mb-3">Safety</h3>
                                <p className="text-gray-600 text-center leading-relaxed">
                                    Your child&apos;s safety is our number one priority. We have strict safety protocols and trained staff to ensure your peace of mind.
                                </p>
                            </div>
                            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-yellow-400">
                                <div className="bg-sky-100 w-16 h-16 rounded-full flex items-center justify-center text-sky-600 mb-6 mx-auto">
                                    <BookOpen size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-center text-gray-900 mb-3">Educational Excellence</h3>
                                <p className="text-gray-600 text-center leading-relaxed">
                                    We provide developmentally appropriate activities and a structured learning environment that prepares children for success.
                                </p>
                            </div>
                            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-yellow-400">
                                <div className="bg-sky-100 w-16 h-16 rounded-full flex items-center justify-center text-sky-600 mb-6 mx-auto">
                                    <Heart size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-center text-gray-900 mb-3">Nurturing Environment</h3>
                                <p className="text-gray-600 text-center leading-relaxed">
                                    We believe in creating a caring environment where every child feels valued and respected.
                                </p>
                            </div>
                            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-yellow-400">
                                <div className="bg-sky-100 w-16 h-16 rounded-full flex items-center justify-center text-sky-600 mb-6 mx-auto">
                                    <Users size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-center text-gray-900 mb-3">Community &amp; Growth</h3>
                                <p className="text-gray-600 text-center leading-relaxed">
                                    We encourage the development of strong relationships between children, families, and staff. We foster a sense of belonging.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Team Section */}
                <section id="team" className="py-24 bg-white">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="text-center mb-16 animate-on-scroll is-visible">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">
                                Meet Our Dedicated Team
                            </h2>
                            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                                At Dammy&apos;s Daycare, our team of professionals is passionate about early childhood education. Each staff member is carefully selected for their experience, dedication, and love for working with children.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 animate-on-scroll delay-200 is-visible">
                            {/* Team Member 1 */}
                            <div className="group relative">
                                <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-4 shadow-md">
                                    <img
                                        alt="Sarah Jenkins"
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                        <p className="text-white text-sm italic">&quot;I love reading stories to the children at nap time!&quot;</p>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <h3 className="text-xl font-bold text-gray-900">Sarah Jenkins</h3>
                                    <p className="text-sky-500 font-bold text-sm mb-1">Center Director</p>
                                    <p className="text-gray-500 text-xs">M.Ed. in Early Childhood Education</p>
                                </div>
                            </div>
                            {/* Team Member 2 */}
                            <div className="group relative">
                                <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-4 shadow-md">
                                    <img
                                        alt="David Rodriguez"
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                        <p className="text-white text-sm italic">&quot;I can play the guitar and love singing nursery rhymes.&quot;</p>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <h3 className="text-xl font-bold text-gray-900">David Rodriguez</h3>
                                    <p className="text-sky-500 font-bold text-sm mb-1">Lead Teacher (Toddlers)</p>
                                    <p className="text-gray-500 text-xs">B.A. in Child Development</p>
                                </div>
                            </div>
                            {/* Team Member 3 */}
                            <div className="group relative">
                                <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-4 shadow-md">
                                    <img
                                        alt="Emily Chen"
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                        <p className="text-white text-sm italic">&quot;I have a golden retriever named Biscuit who loves kids!&quot;</p>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <h3 className="text-xl font-bold text-gray-900">Emily Chen</h3>
                                    <p className="text-sky-500 font-bold text-sm mb-1">Lead Teacher (Preschool)</p>
                                    <p className="text-gray-500 text-xs">Certified Child Development Associate</p>
                                </div>
                            </div>
                            {/* Team Member 4 */}
                            <div className="group relative">
                                <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-4 shadow-md">
                                    <img
                                        alt="Michael Thompson"
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                        <p className="text-white text-sm italic">&quot;I am an expert at building tall block towers.&quot;</p>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <h3 className="text-xl font-bold text-gray-900">Michael Thompson</h3>
                                    <p className="text-sky-500 font-bold text-sm mb-1">Assistant Teacher</p>
                                    <p className="text-gray-500 text-xs">Pursuing B.A. in Education</p>
                                </div>
                            </div>
                        </div>
                        <div className="text-center mt-12 animate-on-scroll delay-300 is-visible">
                            <Link href="/contact" className="text-sky-600 font-bold hover:text-sky-700 hover:underline">
                                Join Our Team →
                            </Link>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-24 bg-white relative overflow-hidden">
                    <div className="container mx-auto px-4 relative z-10 text-center">
                        <div className="animate-on-scroll is-visible">
                            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 font-heading">
                                Ready to Learn More About Dammy&apos;s Daycare?
                            </h2>
                            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                                We would love to show you around! Schedule a tour today and experience our nurturing environment first-hand.
                            </p>
                            <Link
                                href="/book-a-tour"
                                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-xl font-bold py-5 px-12 rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 inline-block"
                            >
                                Book a Tour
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
