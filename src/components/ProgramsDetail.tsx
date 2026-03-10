'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Baby, Gamepad2, GraduationCap, Clock, Sun, CircleCheckBig, Star } from 'lucide-react';

const programs = [
    {
        id: 'infant',
        title: 'Infant Program',
        icon: Baby,
        ageGroup: '6 Weeks - 12 Months',
        image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=1000',
        description: 'Our Infant Program provides a warm, nurturing environment where your baby can feel safe and loved. We focus on sensory development, gentle play, and building trust with consistent caregivers.',
        features: [
            'Individualized feeding and nap schedules',
            'Sensory-rich environment',
            'Daily communication logs'
        ],
        theme: {
            bg: 'bg-sky-50',
            text: 'text-sky-600',
            btn: 'bg-sky-500 hover:bg-sky-600'
        }
    },
    {
        id: 'toddler',
        title: 'Toddler Program',
        icon: Gamepad2,
        ageGroup: '12 Months - 3 Years',
        image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=1000',
        description: 'Our Toddler Program encourages curiosity and independence. Through structured play and exploration, toddlers develop social skills, language, and motor coordination.',
        features: [
            'Interactive learning stations',
            'Potty training support',
            'Creative arts and crafts'
        ],
        theme: {
            bg: 'bg-sky-50',
            text: 'text-sky-600',
            btn: 'bg-sky-500 hover:bg-sky-600'
        }
    },
    {
        id: 'preschool',
        title: 'Preschool Program',
        icon: GraduationCap,
        ageGroup: '3 - 5 Years',
        image: 'https://images.unsplash.com/photo-1503919545889-aef6d293c94c?auto=format&fit=crop&q=80&w=1000',
        description: 'Our Preschool Program prepares children for kindergarten with a balanced curriculum of academics and social-emotional learning. We focus on literacy, math, and problem-solving skills.',
        features: [
            'Kindergarten readiness curriculum',
            'STEM activities and experiments',
            'Music, movement, and language arts'
        ],
        theme: {
            bg: 'bg-sky-50',
            text: 'text-sky-600',
            btn: 'bg-sky-500 hover:bg-sky-600'
        }
    },
    {
        id: 'afterschool',
        title: 'After-School Program',
        icon: Clock,
        ageGroup: '5 - 12 Years',
        image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1000',
        description: 'Our After-School Program offers a safe, productive space for school-age children. We provide homework assistance, enrichment activities, and time to unwind with friends.',
        features: [
            'Homework help and tutoring',
            'Transportation from local schools',
            'Healthy snacks and outdoor play'
        ],
        theme: {
            bg: 'bg-sky-50',
            text: 'text-sky-600',
            btn: 'bg-sky-500 hover:bg-sky-600'
        }
    },
    {
        id: 'summer',
        title: 'Summer Camp Program',
        icon: Sun,
        ageGroup: 'All Ages',
        image: 'https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&q=80&w=1000',
        description: 'Our Summer Camp offers exciting themed activities and adventures that keep children engaged throughout the summer break. With field trips, outdoor play, and creative projects, every week brings new discoveries.',
        features: [
            'Weekly themed activities (Science, Art, Nature, Sports)',
            'Exciting field trips and excursions',
            'Outdoor water play and activities',
            'Team-building and leadership skills',
            'New friendships and social connections'
        ],
        theme: {
            bg: 'bg-orange-50',
            text: 'text-orange-600',
            btn: 'bg-sky-500 hover:bg-sky-600'
        }
    }
];

export default function ProgramsDetail() {
    const [activeTab, setActiveTab] = useState(programs[0].id);

    const activeContent = programs.find((p) => p.id === activeTab) || programs[0];
    const ActiveIcon = activeContent.icon;

    return (
        <>
            {/* Desktop Buttons */}
            <div className="hidden lg:flex justify-center gap-4 mb-12 flex-wrap animate-on-scroll delay-200 is-visible">
                {programs.map((program) => {
                    const isActive = activeTab === program.id;
                    const Icon = program.icon;

                    return (
                        <button
                            key={program.id}
                            onClick={() => setActiveTab(program.id)}
                            className={`flex items-center gap-3 px-6 py-4 rounded-full font-bold transition-all ${isActive
                                    ? 'bg-sky-500 text-white shadow-lg scale-105'
                                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                                }`}
                        >
                            <Icon size={20} strokeWidth={2} />
                            <span>{program.title}</span>
                        </button>
                    );
                })}
            </div>

            {/* Mobile Dropdown */}
            <div className="lg:hidden mb-8 animate-on-scroll is-visible">
                <select
                    value={activeTab}
                    onChange={(e) => setActiveTab(e.target.value)}
                    className="w-full p-4 rounded-xl border-2 border-sky-200 bg-white text-gray-700 font-bold outline-none ring-sky-500 focus:ring-2"
                >
                    {programs.map((program) => (
                        <option key={program.id} value={program.id}>
                            {program.title}
                        </option>
                    ))}
                </select>
            </div>

            {/* Content Area */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden animate-fade-in relative z-10 transition-all duration-300">
                <div className="flex flex-col lg:flex-row">
                    <div className="lg:w-2/5 relative">
                        <div className="aspect-[4/3] lg:aspect-auto lg:h-full">
                            <img
                                alt={activeContent.title}
                                className="w-full h-full object-cover"
                                src={activeContent.image}
                            />
                        </div>
                        <div
                            className={`absolute top-4 right-4 ${activeContent.theme.bg} ${activeContent.theme.text} px-4 py-2 rounded-full font-bold text-sm shadow-lg`}
                        >
                            {activeContent.ageGroup}
                        </div>
                    </div>
                    <div className="lg:w-3/5 p-8 md:p-12">
                        <div className="flex items-center gap-3 mb-6">
                            <div className={`${activeContent.theme.bg} ${activeContent.theme.text} p-3 rounded-full`}>
                                <ActiveIcon size={32} strokeWidth={2} />
                            </div>
                            <h3 className="text-3xl md:text-4xl font-bold text-gray-800 font-heading">
                                {activeContent.title}
                            </h3>
                        </div>
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            {activeContent.description}
                        </p>
                        <div className="mb-8">
                            <h4 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <CircleCheckBig size={24} className="text-green-500" strokeWidth={2} />
                                Key Features
                            </h4>
                            <ul className="space-y-3">
                                {activeContent.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-3 text-gray-700">
                                        <Star
                                            size={20}
                                            className="text-yellow-400 flex-shrink-0 mt-1"
                                            fill="currentColor"
                                        />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <Link
                            href="/book-a-tour"
                            className={`${activeContent.theme.btn} text-white font-bold py-3 px-8 rounded-full shadow-md transition-all transform hover:-translate-y-1 inline-block`}
                        >
                            Learn More About This Program
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
