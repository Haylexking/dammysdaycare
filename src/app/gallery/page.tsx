'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
    Lock, ChevronLeft, ChevronRight, Camera, BookOpen, Sun,
    PartyPopper, Palette, House, Play, ArrowRight
} from 'lucide-react';

const slides = [
    {
        image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=1600",
        caption: "Story Time - Building literacy skills"
    },
    {
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&q=80&w=1600",
        caption: "Outdoor Adventures - Exploring nature"
    },
    {
        image: "https://images.unsplash.com/photo-1560264280-88b68371db39?auto=format&fit=crop&q=80&w=1600",
        caption: "Creative Arts - Expressing imagination"
    },
    {
        image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=1600",
        caption: "Group Play - Developing social skills"
    },
    {
        image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=1600",
        caption: "Healthy Meals - Nutritious and delicious"
    }
];

export default function Gallery() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    const goToSlide = (index: number) => {
        setCurrentSlide(index);
    };

    return (
        <main className="min-h-screen font-sans bg-white selection:bg-yellow-200 selection:text-gray-900">

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-[#5ABFF2]">
                <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                <div className="absolute bottom-10 right-10 w-64 h-64 bg-yellow-300/20 rounded-full blur-3xl"></div>
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="max-w-4xl mx-auto text-center text-white">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 font-heading animate-on-scroll is-visible">
                            Life at <span className="text-yellow-300">Dammy&apos;s Daycare</span>
                        </h1>
                        <p className="text-xl md:text-2xl mb-4 text-white/90 font-light animate-on-scroll delay-100 is-visible">
                            Peek into our playful, safe, and learning-filled days—through real moments with our children and educators.
                        </p>
                        <p className="text-sm md:text-base mb-8 text-white/80 flex items-center justify-center gap-2 animate-on-scroll delay-200 is-visible">
                            <Lock size={16} />
                            All photos shared with written parent consent
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-on-scroll delay-300 is-visible">
                            <Link
                                href="/book-a-tour"
                                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-lg font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                            >
                                Book a Tour
                            </Link>
                            <Link
                                href="/programs"
                                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border-2 border-white text-white text-lg font-bold py-4 px-8 rounded-full shadow-lg transition-all"
                            >
                                See Our Programs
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

            {/* Highlights Slider */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-12 animate-on-scroll is-visible">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">Highlights From Our Daycare</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Explore some of our favorite moments captured throughout the year
                        </p>
                    </div>
                    <div className="relative max-w-5xl mx-auto animate-on-scroll delay-100 is-visible">
                        <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl bg-gray-100">
                            <div className="absolute inset-0 transition-opacity duration-500">
                                {slides.map((slide, index) => (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img
                                        key={index}
                                        src={slide.image}
                                        alt={slide.caption}
                                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${index === currentSlide ? 'opacity-100 relative' : 'opacity-0'
                                            }`}
                                    />
                                ))}
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>
                            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white pointer-events-none">
                                <p className="text-lg md:text-xl font-semibold transition-opacity duration-300">
                                    {slides[currentSlide].caption}
                                </p>
                            </div>

                            <button
                                onClick={prevSlide}
                                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all z-10 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-sky-400"
                                aria-label="Previous slide"
                            >
                                <ChevronLeft size={24} />
                            </button>
                            <button
                                onClick={nextSlide}
                                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all z-10 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-sky-400"
                                aria-label="Next slide"
                            >
                                <ChevronRight size={24} />
                            </button>
                        </div>
                        <div className="flex justify-center gap-3 mt-6">
                            {slides.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToSlide(index)}
                                    className={`h-3 rounded-full transition-all ${index === currentSlide ? 'w-8 bg-sky-500' : 'w-3 bg-gray-300 hover:bg-sky-300'
                                        }`}
                                    aria-label={`Go to slide ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Photo Albums Grid */}
            <section className="py-20 bg-gradient-to-b from-[#5ABFF2]/5 to-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-12 animate-on-scroll is-visible">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">Explore Our Photo Albums</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Browse through our curated collections of special moments and daily activities
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-on-scroll delay-200 is-visible">
                        {[
                            { title: 'Everyday Moments', desc: 'Capturing the joy of daily activities and routines', photoCount: 24, icon: Camera, img: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=800' },
                            { title: 'Learning & Play', desc: 'Educational activities and interactive games', photoCount: 32, icon: BookOpen, img: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=800' },
                            { title: 'Outdoor Fun', desc: 'Adventures in our playground and nature walks', photoCount: 28, icon: Sun, img: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&q=80&w=800' },
                            { title: 'Special Events & Celebrations', desc: 'Birthdays, holidays, and memorable occasions', photoCount: 18, icon: PartyPopper, img: 'https://images.unsplash.com/photo-1514415008039-efa173293080?auto=format&fit=crop&q=80&w=800' },
                            { title: 'Art & Creativity', desc: 'Masterpieces created by our little artists', photoCount: 36, icon: Palette, img: 'https://images.unsplash.com/photo-1560264280-88b68371db39?auto=format&fit=crop&q=80&w=800' },
                            { title: 'Our Spaces', desc: 'Tour of our safe and engaging facilities', photoCount: 15, icon: House, img: 'https://images.unsplash.com/photo-1502086223501-68119136a64b?auto=format&fit=crop&q=80&w=800' }
                        ].map((album, idx) => (
                            <div key={idx} className="group cursor-pointer">
                                <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                                    <div className="relative aspect-[4/3] overflow-hidden">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            alt={album.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                            src={album.img}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-gray-800">
                                            {album.photoCount} photos
                                        </div>
                                        <div className="absolute bottom-4 left-4 text-white">
                                            <album.icon size={32} className="mb-2" />
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-sky-500 transition-colors">{album.title}</h3>
                                        <p className="text-gray-600">{album.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Video Moments */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-12 animate-on-scroll is-visible">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">Video Moments</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Watch our daycare come to life through these special video highlights
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto animate-on-scroll delay-100 is-visible">
                        {[
                            { title: 'Morning Drop-Off', img: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=600' },
                            { title: 'Circle Time Activities', img: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=600' },
                            { title: 'Outdoor Playtime', img: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&q=80&w=600' },
                            { title: 'Art & Craft Activity', img: 'https://images.unsplash.com/photo-1560264280-88b68371db39?auto=format&fit=crop&q=80&w=600' }
                        ].map((video, idx) => (
                            <div key={idx} className="cursor-pointer group">
                                <div className="relative aspect-video rounded-xl overflow-hidden shadow-lg">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img alt={video.title} className="w-full h-full object-cover" src={video.img} />
                                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors"></div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="bg-yellow-400 group-hover:bg-yellow-500 text-gray-900 p-4 rounded-full shadow-xl transition-all">
                                            <Play size={28} className="fill-current" />
                                        </div>
                                    </div>
                                </div>
                                <h3 className="text-center mt-3 font-bold text-gray-800 group-hover:text-sky-500 transition-colors">{video.title}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Day in the Life */}
            <section className="py-20 bg-gradient-to-b from-[#F8C537]/10 to-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-16 animate-on-scroll is-visible">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">A Day in the Life at Dammy&apos;s</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Follow along with a typical day at our daycare from morning to evening
                        </p>
                    </div>
                    <div className="max-w-4xl mx-auto">
                        {/* Desktop Timeline */}
                        <div className="hidden md:block relative animate-on-scroll delay-100 is-visible">
                            <div className="absolute left-0 right-0 top-1/2 h-2 bg-yellow-400 rounded-full -translate-y-1/2"></div>
                            <div className="grid grid-cols-6 gap-4 relative">
                                {[
                                    { time: '8:00 AM', title: 'Welcome & Arrival', desc: 'Warm greetings and settling into the day', img: 'https://images.unsplash.com/photo-1544776193-352d25ca82cd?auto=format&fit=crop&q=80&w=400' },
                                    { time: '9:30 AM', title: 'Circle Time', desc: 'Songs, stories, and group learning', img: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=400' },
                                    { time: '11:30 AM', title: 'Lunch Time', desc: 'Nutritious meals in a social setting', img: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=400' },
                                    { time: '1:00 PM', title: 'Nap Time', desc: 'Peaceful rest to recharge energy', img: 'https://images.unsplash.com/photo-1544776193-352d25ca82cd?auto=format&fit=crop&q=80&w=400' },
                                    { time: '3:00 PM', title: 'Outdoor Play', desc: 'Active play and exploration outside', img: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&q=80&w=400' },
                                    { time: '4:30 PM', title: 'Pick-Up Time', desc: 'Sharing the day\'s adventures', img: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=400' },
                                ].map((step, idx) => (
                                    <div key={idx} className="flex flex-col items-center">
                                        <div className="relative mb-4">
                                            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-yellow-400 shadow-lg bg-white">
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img alt={step.title} className="w-full h-full object-cover" src={step.img} />
                                            </div>
                                        </div>
                                        <div className="bg-white rounded-xl p-4 shadow-md text-center border border-gray-100 flex-1 flex flex-col justify-center w-full">
                                            <span className="text-sky-500 font-bold text-sm block mb-1">{step.time}</span>
                                            <h4 className="font-bold text-gray-800 text-sm mb-1">{step.title}</h4>
                                            <p className="text-xs text-gray-600">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Mobile Timeline */}
                        <div className="md:hidden space-y-6 animate-on-scroll delay-100 is-visible">
                            {/* ... mapping similar logic but vertically stacked ... */}
                            {[
                                { time: '8:00 AM', title: 'Welcome & Arrival', desc: 'Warm greetings and settling into the day', img: 'https://images.unsplash.com/photo-1544776193-352d25ca82cd?auto=format&fit=crop&q=80&w=400' },
                                { time: '9:30 AM', title: 'Circle Time', desc: 'Songs, stories, and group learning', img: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=400' },
                                { time: '11:30 AM', title: 'Lunch Time', desc: 'Nutritious meals in a social setting', img: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=400' },
                                { time: '1:00 PM', title: 'Nap Time', desc: 'Peaceful rest to recharge energy', img: 'https://images.unsplash.com/photo-1544776193-352d25ca82cd?auto=format&fit=crop&q=80&w=400' },
                                { time: '3:00 PM', title: 'Outdoor Play', desc: 'Active play and exploration outside', img: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&q=80&w=400' },
                                { time: '4:30 PM', title: 'Pick-Up Time', desc: 'Sharing the day\'s adventures', img: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=400' },
                            ].map((step, idx, arr) => (
                                <div key={idx} className="flex gap-4">
                                    <div className="flex flex-col items-center">
                                        <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-yellow-400 shadow-lg bg-white flex-shrink-0">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img alt={step.title} className="w-full h-full object-cover" src={step.img} />
                                        </div>
                                        {idx !== arr.length - 1 && <div className="w-1 flex-grow bg-yellow-400 mt-2"></div>}
                                    </div>
                                    <div className="flex-grow pb-6 pt-1">
                                        <span className="text-sky-500 font-bold text-sm block mb-1">{step.time}</span>
                                        <h4 className="font-bold text-gray-800 mb-1">{step.title}</h4>
                                        <p className="text-sm text-gray-600">{step.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Privacy & Safety */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="max-w-3xl mx-auto animate-on-scroll is-visible">
                        <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-3xl p-8 md:p-10 border border-sky-100 shadow-lg">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="bg-sky-500 p-4 rounded-2xl text-white">
                                    <Lock size={32} />
                                </div>
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 font-heading">Privacy & Safety in Our Media</h2>
                            </div>
                            <p className="text-gray-700 mb-4 leading-relaxed">
                                At Dammy&apos;s Daycare, we take your child&apos;s privacy seriously. All photos and videos shared on our website and social media channels are only posted with explicit written consent from parents or guardians.
                            </p>
                            <p className="text-gray-700 mb-6 leading-relaxed">
                                We follow strict protocols to ensure that media featuring your child is used appropriately and securely. If you have any questions about our media policy or wish to update your consent preferences, please contact our office.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button className="flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-6 rounded-full transition-colors">
                                    <Lock size={18} />
                                    View Privacy Policy
                                </button>
                                <button className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-sky-600 font-bold py-3 px-6 rounded-full border-2 border-sky-200 transition-colors">
                                    Update Consent
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        alt=""
                        className="w-full h-full object-cover"
                        src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=1600"
                    />
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <div className="animate-on-scroll is-visible">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 font-heading">Love What You See?</h2>
                        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                            We&apos;d love to show you around in person and answer any questions you may have about our programs and facilities.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/book-a-tour"
                                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-xl font-bold py-5 px-12 rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1"
                            >
                                Book a Tour
                            </Link>
                            <Link
                                href="/admissions"
                                className="bg-white hover:bg-gray-50 border-2 border-sky-400 text-sky-600 text-xl font-bold py-5 px-12 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                            >
                                Learn About Admissions
                                <ArrowRight size={20} />
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="absolute top-0 left-0 w-64 h-64 bg-sky-100 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 opacity-60"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-100 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 opacity-60"></div>
            </section>

        </main>
    );
}
