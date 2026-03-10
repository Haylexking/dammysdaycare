'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Baby, Gamepad2, GraduationCap, Clock, Sun } from 'lucide-react';

const programs = [
    {
        id: 'infant',
        title: 'Infant Care',
        subtitle: '6-12 months',
        icon: Baby,
        content: (
            <>
                <div className="flex items-center gap-3 mb-4 animate-fade-in">
                    <span className="bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">6-12 months</span>
                    <h3 className="text-2xl font-bold text-gray-800 font-heading">Infant Care Program</h3>
                </div>
                <p className="text-lg text-gray-600 mb-6 flex-grow animate-fade-in">Our infant program focuses on providing a warm, nurturing environment where babies feel safe to explore. We maintain a low caregiver-to-child ratio to ensure personal attention.</p>
                <div className="aspect-video w-full rounded-xl overflow-hidden mb-6 shadow-md animate-fade-in">
                    <img alt="Infant Care" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" src="https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=800" />
                </div>
                <div className="mt-auto pt-4 border-t border-gray-200 animate-fade-in">
                    <Link href="/programs/#infant" className="text-sky-600 font-bold hover:text-sky-700 hover:underline">Explore Infant Care Details →</Link>
                </div>
            </>
        )
    },
    {
        id: 'toddler',
        title: 'Toddler Program',
        subtitle: '1-2 years',
        icon: Gamepad2,
        content: (
            <>
                <div className="flex items-center gap-3 mb-4 animate-fade-in">
                    <span className="bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">1-2 years</span>
                    <h3 className="text-2xl font-bold text-gray-800 font-heading">Toddler Program</h3>
                </div>
                <p className="text-lg text-gray-600 mb-6 flex-grow animate-fade-in">Toddlers are curious explorers! Our program encourages active play, sensory experiences, and early social interaction to support their rapid development.</p>
                <div className="aspect-video w-full rounded-xl overflow-hidden mb-6 shadow-md animate-fade-in">
                    <img alt="Toddler Program" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=800" />
                </div>
                <div className="mt-auto pt-4 border-t border-gray-200 animate-fade-in">
                    <Link href="/programs/#toddler" className="text-sky-600 font-bold hover:text-sky-700 hover:underline">Explore Toddler Program Details →</Link>
                </div>
            </>
        )
    },
    {
        id: 'preschool',
        title: 'Preschool',
        subtitle: '3-4 years',
        icon: GraduationCap,
        content: (
            <>
                <div className="flex items-center gap-3 mb-4 animate-fade-in">
                    <span className="bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">3-4 years</span>
                    <h3 className="text-2xl font-bold text-gray-800 font-heading">Preschool Program</h3>
                </div>
                <p className="text-lg text-gray-600 mb-6 flex-grow animate-fade-in">Our preschool curriculum prepares children for kindergarten through structured learning, creative arts, and collaborative play, fostering independence and confidence.</p>
                <div className="aspect-video w-full rounded-xl overflow-hidden mb-6 shadow-md animate-fade-in">
                    <img alt="Preschool Program" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" src="https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=800" />
                </div>
                <div className="mt-auto pt-4 border-t border-gray-200 animate-fade-in">
                    <Link href="/programs/#preschool" className="text-sky-600 font-bold hover:text-sky-700 hover:underline">Explore Preschool Details →</Link>
                </div>
            </>
        )
    },
    {
        id: 'afterschool',
        title: 'After-School Care',
        subtitle: '5-12 years',
        icon: Clock,
        content: (
            <>
                <div className="flex items-center gap-3 mb-4 animate-fade-in">
                    <span className="bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">5-12 years</span>
                    <h3 className="text-2xl font-bold text-gray-800 font-heading">After-School Care</h3>
                </div>
                <p className="text-lg text-gray-600 mb-6 flex-grow animate-fade-in">A safe and productive space for school-aged children to unwind, complete homework with assistance, and engage in fun extracurricular activities.</p>
                <div className="aspect-video w-full rounded-xl overflow-hidden mb-6 shadow-md animate-fade-in">
                    <img alt="After-School Care" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" src="https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&q=80&w=800" />
                </div>
                <div className="mt-auto pt-4 border-t border-gray-200 animate-fade-in">
                    <Link href="/programs/#afterschool" className="text-sky-600 font-bold hover:text-sky-700 hover:underline">Explore After-School Details →</Link>
                </div>
            </>
        )
    },
    {
        id: 'summercamp',
        title: 'Summer Camp',
        subtitle: 'All Ages',
        icon: Sun,
        content: (
            <>
                <div className="flex items-center gap-3 mb-4 animate-fade-in">
                    <span className="bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">All Ages</span>
                    <h3 className="text-2xl font-bold text-gray-800 font-heading">Summer Camp</h3>
                </div>
                <p className="text-lg text-gray-600 mb-6 flex-grow animate-fade-in">Exciting activities to keep your child engaged all summer. Outdoor adventures, water play, and themed weeks ensure a memorable break.</p>
                <div className="aspect-video w-full rounded-xl overflow-hidden mb-6 shadow-md animate-fade-in">
                    <img alt="Summer Camp" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" src="https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&q=80&w=800" />
                </div>
                <div className="mt-auto pt-4 border-t border-gray-200 animate-fade-in">
                    <Link href="/programs/#summercamp" className="text-sky-600 font-bold hover:text-sky-700 hover:underline">Explore Summer Camp Details →</Link>
                </div>
            </>
        )
    }
];

export default function ProgramsTabs() {
    const [activeTab, setActiveTab] = useState(programs[0].id);

    const activeContent = programs.find((p) => p.id === activeTab)?.content;

    return (
        <div className="flex flex-col lg:flex-row gap-8 bg-white rounded-3xl shadow-xl overflow-hidden p-6 md:p-8 animate-on-scroll delay-200 is-visible">
            {/* Tabs Navigation */}
            <div className="lg:w-1/3 flex flex-col gap-3">
                {programs.map((program) => {
                    const isActive = activeTab === program.id;
                    const Icon = program.icon;
                    return (
                        <button
                            key={program.id}
                            onClick={() => setActiveTab(program.id)}
                            className={`flex items-center gap-4 p-4 rounded-xl text-left transition-all hover:bg-gray-50 border-l-4 ${isActive ? 'border-sky-400 bg-sky-50 shadow-sm' : 'border-transparent'
                                }`}
                        >
                            <div className={`p-3 rounded-full transition-colors ${isActive ? 'bg-sky-400 text-white' : 'bg-gray-100 text-gray-500'
                                }`}>
                                <Icon size={24} strokeWidth={2} />
                            </div>
                            <div>
                                <h3 className={`font-bold transition-colors ${isActive ? 'text-gray-900' : 'text-gray-600'}`}>
                                    {program.title}
                                </h3>
                                <span className="text-sm text-gray-500">{program.subtitle}</span>
                            </div>
                        </button>
                    );
                })}
            </div>

            {/* Content Area */}
            <div className="lg:w-2/3 bg-gray-50 rounded-2xl p-6 md:p-8 relative overflow-hidden">
                <div className="h-full flex flex-col transition-opacity duration-300 opacity-100">
                    {activeContent}
                </div>
            </div>
        </div>
    );
}
