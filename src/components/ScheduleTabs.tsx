'use client';

import { useState } from 'react';
import { Clock, Baby, Backpack } from 'lucide-react';

type TabId = 'infants' | 'toddlers' | 'preschool' | 'afterschool';

export default function ScheduleTabs() {
    const [activeTab, setActiveTab] = useState<TabId>('infants');

    return (
        <>
            {/* Tab Buttons */}
            <div className="flex flex-wrap justify-center gap-3 mb-10 animate-on-scroll delay-100 is-visible">
                <button
                    onClick={() => setActiveTab('infants')}
                    className={`px-6 py-3 rounded-full font-bold transition-all ${activeTab === 'infants'
                            ? 'bg-yellow-400 text-gray-900 shadow-md'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                >
                    Infants (6-12 months)
                </button>
                <button
                    onClick={() => setActiveTab('toddlers')}
                    className={`px-6 py-3 rounded-full font-bold transition-all ${activeTab === 'toddlers'
                            ? 'bg-yellow-400 text-gray-900 shadow-md'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                >
                    Toddlers (1-2 years)
                </button>
                <button
                    onClick={() => setActiveTab('preschool')}
                    className={`px-6 py-3 rounded-full font-bold transition-all ${activeTab === 'preschool'
                            ? 'bg-yellow-400 text-gray-900 shadow-md'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                >
                    Preschoolers (3-4 years)
                </button>
                <button
                    onClick={() => setActiveTab('afterschool')}
                    className={`px-6 py-3 rounded-full font-bold transition-all ${activeTab === 'afterschool'
                            ? 'bg-yellow-400 text-gray-900 shadow-md'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                >
                    After-School (5-12 years)
                </button>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-sky-50 rounded-3xl p-6 md:p-10 shadow-lg min-h-[400px] animate-on-scroll delay-200 is-visible relative overflow-hidden">

                {/* Infants Content */}
                <div className={`transition-all duration-300 absolute inset-0 p-6 md:p-10 ${activeTab === 'infants' ? 'opacity-100 visible z-10' : 'opacity-0 invisible z-0'}`}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                </div>

                {/* Toddlers Content */}
                <div className={`transition-all duration-300 absolute inset-0 flex items-center justify-center p-6 md:p-10 ${activeTab === 'toddlers' ? 'opacity-100 visible z-10' : 'opacity-0 invisible z-0'}`}>
                    <div className="text-center py-20 w-full animate-fade-in">
                        <div className="inline-block p-4 rounded-full bg-yellow-100 mb-4">
                            <Baby size={48} className="text-yellow-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">Toddler Schedule Coming Soon</h3>
                        <p className="text-gray-600">We are currently updating the detailed schedule for our toddler program.</p>
                    </div>
                </div>

                {/* Preschoolers Content */}
                <div className={`transition-all duration-300 absolute inset-0 p-6 md:p-10 ${activeTab === 'preschool' ? 'opacity-100 visible z-10' : 'opacity-0 invisible z-0'}`}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                                    <p className="text-gray-600">Learning Centers (Literacy, Math, Science)</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">10:30 AM</p>
                                    <p className="text-gray-600">Outdoor Play &amp; Gross Motor</p>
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
                                    <p className="text-gray-600">Wash Up &amp; Lunch</p>
                                </div>
                                <div className="border-l-4 border-sky-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">12:00 PM</p>
                                    <p className="text-gray-600">Story &amp; Rest Time</p>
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
                                    <p className="text-sm font-bold text-gray-700">4:15 PM</p>
                                    <p className="text-gray-600">Free Play &amp; Choice Time</p>
                                </div>
                                <div className="border-l-4 border-yellow-400 pl-4">
                                    <p className="text-sm font-bold text-gray-700">5:00 PM</p>
                                    <p className="text-gray-600">Pickup &amp; Daily Reports</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Afterschool Content */}
                <div className={`transition-all duration-300 absolute inset-0 flex items-center justify-center p-6 md:p-10 ${activeTab === 'afterschool' ? 'opacity-100 visible z-10' : 'opacity-0 invisible z-0'}`}>
                    <div className="text-center py-20 w-full animate-fade-in">
                        <div className="inline-block p-4 rounded-full bg-sky-100 mb-4">
                            <Backpack size={48} className="text-sky-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">After-School Schedule Coming Soon</h3>
                        <p className="text-gray-600">We are currently updating the detailed schedule for our after-school program.</p>
                    </div>
                </div>

            </div>
        </>
    );
}
