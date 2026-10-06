'use client';

import { useState } from 'react';
import { Clock, Baby, Backpack, Sparkles, Heart } from 'lucide-react';

type TabId = 'infants' | 'toddlers' | 'preschool' | 'afterschool';

export default function ScheduleTabs() {
    const [activeTab, setActiveTab] = useState<TabId>('infants');

    return (
        <div className="w-full">
            {/* Tab Buttons */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 animate-on-scroll delay-100 is-visible">
                <button
                    onClick={() => setActiveTab('infants')}
                    className={`px-5 py-2.5 sm:px-6 sm:py-3 rounded-full font-bold text-sm sm:text-base transition-all ${activeTab === 'infants'
                        ? 'bg-yellow-400 text-gray-900 shadow-md scale-105'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                >
                    Infants (6-12 mos)
                </button>
                <button
                    onClick={() => setActiveTab('toddlers')}
                    className={`px-5 py-2.5 sm:px-6 sm:py-3 rounded-full font-bold text-sm sm:text-base transition-all ${activeTab === 'toddlers'
                        ? 'bg-yellow-400 text-gray-900 shadow-md scale-105'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                >
                    Toddlers (1-2 yrs)
                </button>
                <button
                    onClick={() => setActiveTab('preschool')}
                    className={`px-5 py-2.5 sm:px-6 sm:py-3 rounded-full font-bold text-sm sm:text-base transition-all ${activeTab === 'preschool'
                        ? 'bg-yellow-400 text-gray-900 shadow-md scale-105'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                >
                    Preschool (3-4 yrs)
                </button>
                <button
                    onClick={() => setActiveTab('afterschool')}
                    className={`px-5 py-2.5 sm:px-6 sm:py-3 rounded-full font-bold text-sm sm:text-base transition-all ${activeTab === 'afterschool'
                        ? 'bg-yellow-400 text-gray-900 shadow-md scale-105'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                >
                    After-School (5-12 yrs)
                </button>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-sky-50 rounded-3xl p-6 md:p-10 shadow-lg animate-on-scroll delay-200 is-visible border border-yellow-100/60">

                {/* Infants Content */}
                {activeTab === 'infants' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 transition-opacity duration-300">
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="bg-yellow-100 p-3 rounded-full">
                                    <Clock className="text-yellow-600" size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">Morning</h3>
                            </div>
                            <div className="space-y-4">
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">7:00 AM</p>
                                    <p className="text-gray-600">Arrival &amp; Free Play</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">8:30 AM</p>
                                    <p className="text-gray-600">Breakfast &amp; Bottle Feeding</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">9:00 AM</p>
                                    <p className="text-gray-600">Sensory &amp; Tummy Time</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">10:00 AM</p>
                                    <p className="text-gray-600">Morning Nap</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="bg-sky-100 p-3 rounded-full">
                                    <Clock className="text-sky-600" size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">Midday</h3>
                            </div>
                            <div className="space-y-4">
                                <div className="border-l-4 border-sky-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">11:30 AM</p>
                                    <p className="text-gray-600">Wake Up &amp; Diaper Change</p>
                                </div>
                                <div className="border-l-4 border-sky-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">12:00 PM</p>
                                    <p className="text-gray-600">Lunch &amp; Bottle Feeding</p>
                                </div>
                                <div className="border-l-4 border-sky-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">12:30 PM</p>
                                    <p className="text-gray-600">Gentle Play &amp; Songs</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="bg-yellow-100 p-3 rounded-full">
                                    <Clock className="text-yellow-600" size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">Afternoon</h3>
                            </div>
                            <div className="space-y-4">
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">1:00 PM</p>
                                    <p className="text-gray-600">Afternoon Nap</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">3:00 PM</p>
                                    <p className="text-gray-600">Snack Time</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">3:30 PM</p>
                                    <p className="text-gray-600">Playtime &amp; Story</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">5:00 PM</p>
                                    <p className="text-gray-600">Pickup &amp; Parent Updates</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Toddlers Content */}
                {activeTab === 'toddlers' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 transition-opacity duration-300">
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="bg-yellow-100 p-3 rounded-full">
                                    <Baby className="text-yellow-600" size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">Morning</h3>
                            </div>
                            <div className="space-y-4">
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">7:00 AM</p>
                                    <p className="text-gray-600">Arrival &amp; Gentle Play</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">8:30 AM</p>
                                    <p className="text-gray-600">Nutritious Breakfast</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">9:15 AM</p>
                                    <p className="text-gray-600">Circle Time &amp; Rhymes</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">10:00 AM</p>
                                    <p className="text-gray-600">Outdoor Playground Play</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="bg-sky-100 p-3 rounded-full">
                                    <Clock className="text-sky-600" size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">Midday</h3>
                            </div>
                            <div className="space-y-4">
                                <div className="border-l-4 border-sky-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">11:30 AM</p>
                                    <p className="text-gray-600">Family-Style Lunch</p>
                                </div>
                                <div className="border-l-4 border-sky-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">12:15 PM</p>
                                    <p className="text-gray-600">Storytime &amp; Lullabies</p>
                                </div>
                                <div className="border-l-4 border-sky-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">12:45 PM</p>
                                    <p className="text-gray-600">Peaceful Nap Time</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="bg-yellow-100 p-3 rounded-full">
                                    <Sparkles className="text-yellow-600" size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">Afternoon</h3>
                            </div>
                            <div className="space-y-4">
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">2:30 PM</p>
                                    <p className="text-gray-600">Wake Up &amp; Potty / Diaper</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">3:00 PM</p>
                                    <p className="text-gray-600">Wholesome Afternoon Snack</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">3:30 PM</p>
                                    <p className="text-gray-600">Sensory Art &amp; Building Blocks</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">5:00 PM</p>
                                    <p className="text-gray-600">Pickup &amp; Daily Updates</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Preschoolers Content */}
                {activeTab === 'preschool' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 transition-opacity duration-300">
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="bg-yellow-100 p-3 rounded-full">
                                    <Clock className="text-yellow-600" size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">Morning</h3>
                            </div>
                            <div className="space-y-4">
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">7:00 AM</p>
                                    <p className="text-gray-600">Arrival &amp; Breakfast</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">8:30 AM</p>
                                    <p className="text-gray-600">Morning Circle &amp; Calendar</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">9:00 AM</p>
                                    <p className="text-gray-600">Learning Centers (Literacy &amp; STEM)</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">10:30 AM</p>
                                    <p className="text-gray-600">Outdoor Play &amp; Sports</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="bg-sky-100 p-3 rounded-full">
                                    <Clock className="text-sky-600" size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">Midday</h3>
                            </div>
                            <div className="space-y-4">
                                <div className="border-l-4 border-sky-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">11:30 AM</p>
                                    <p className="text-gray-600">Wash Up &amp; Warm Lunch</p>
                                </div>
                                <div className="border-l-4 border-sky-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">12:00 PM</p>
                                    <p className="text-gray-600">Story &amp; Rest Time</p>
                                </div>
                                <div className="border-l-4 border-sky-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">1:00 PM</p>
                                    <p className="text-gray-600">Quiet Literacy / Mindfulness</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="bg-yellow-100 p-3 rounded-full">
                                    <Heart className="text-yellow-600" size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">Afternoon</h3>
                            </div>
                            <div className="space-y-4">
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">2:00 PM</p>
                                    <p className="text-gray-600">Wake Up &amp; Snack</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">2:30 PM</p>
                                    <p className="text-gray-600">Creative Arts &amp; Projects</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">3:30 PM</p>
                                    <p className="text-gray-600">Music &amp; Movement</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">5:00 PM</p>
                                    <p className="text-gray-600">Pickup &amp; Daily Reports</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Afterschool Content */}
                {activeTab === 'afterschool' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 transition-opacity duration-300">
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="bg-sky-100 p-3 rounded-full">
                                    <Backpack className="text-sky-600" size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">Arrival &amp; Snack</h3>
                            </div>
                            <div className="space-y-4">
                                <div className="border-l-4 border-sky-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">3:15 PM</p>
                                    <p className="text-gray-600">School Pick-Up &amp; Check-In</p>
                                </div>
                                <div className="border-l-4 border-sky-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">3:30 PM</p>
                                    <p className="text-gray-600">Healthy After-School Snack</p>
                                </div>
                                <div className="border-l-4 border-sky-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">3:45 PM</p>
                                    <p className="text-gray-600">Check-In &amp; Decompression</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="bg-yellow-100 p-3 rounded-full">
                                    <Clock className="text-yellow-600" size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">Study &amp; Focus</h3>
                            </div>
                            <div className="space-y-4">
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">4:00 PM</p>
                                    <p className="text-gray-600">Homework Support &amp; Tutoring</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">4:45 PM</p>
                                    <p className="text-gray-600">Independent Reading &amp; Logic Puzzles</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="bg-sky-100 p-3 rounded-full">
                                    <Sparkles className="text-sky-600" size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">Activities &amp; Wrap-Up</h3>
                            </div>
                            <div className="space-y-4">
                                <div className="border-l-4 border-sky-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">5:15 PM</p>
                                    <p className="text-gray-600">Outdoor Sports &amp; Creative Clubs</p>
                                </div>
                                <div className="border-l-4 border-sky-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">5:45 PM</p>
                                    <p className="text-gray-600">Pack-Up &amp; Family Pick-Up</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}
