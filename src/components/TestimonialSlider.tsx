'use client';

import { useState, useEffect } from 'react';
import { Star } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        quote: "Leaving my baby was hard, but the team at Dammy's made the transition so smooth. They send updates and photos which gives me such peace of mind.",
        authorInitials: 'E',
        authorName: 'Emily Davis',
        authorRole: 'Parent of Infant'
    },
    {
        id: 2,
        quote: "The summer camp was a blast for my kids. They made new friends and enjoyed all the outdoor activities. We'll definitely be back next year!",
        authorInitials: 'S',
        authorName: 'Sarah Jenkins',
        authorRole: 'Parent of 2'
    },
    {
        id: 3,
        quote: "From the safe environment to the amazing staff, I couldn't be happier. Our son has learned so much in the preschool program here.",
        authorInitials: 'M',
        authorName: 'Michael T.',
        authorRole: 'Parent of Preschooler'
    }
];

export default function TestimonialSlider() {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((current) => (current + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const activeItem = testimonials[activeIndex];

    return (
        <div className="max-w-4xl mx-auto relative animate-on-scroll delay-200 is-visible">
            <div className="p-2 sm:p-4">
                <div
                    key={activeItem.id}
                    className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 shadow-xl border-t-8 border-yellow-400 transition-all duration-500"
                >
                    <div className="flex justify-center mb-6">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} size={24} className="text-yellow-400 fill-current" />
                        ))}
                    </div>
                    <p className="text-lg sm:text-xl md:text-2xl text-gray-700 italic mb-8 font-light leading-relaxed">
                        &quot;{activeItem.quote}&quot;
                    </p>
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-sky-100 text-sky-700 rounded-full mb-3 flex items-center justify-center text-2xl font-bold shadow-inner">
                            {activeItem.authorInitials}
                        </div>
                        <h4 className="font-bold text-gray-900 text-lg">{activeItem.authorName}</h4>
                        <p className="text-sky-500 font-medium">{activeItem.authorRole}</p>
                    </div>
                </div>
            </div>
            <div className="flex justify-center gap-3 mt-6 sm:mt-8">
                {testimonials.map((_, index) => (
                    <button
                        key={index}
                        className={`h-3 rounded-full transition-all ${activeIndex === index ? 'bg-sky-500 w-8' : 'w-3 bg-gray-300 hover:bg-sky-300'
                            }`}
                        onClick={() => setActiveIndex(index)}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}
