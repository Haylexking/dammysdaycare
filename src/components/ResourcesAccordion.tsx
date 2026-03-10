'use client';

import { useState } from 'react';
import { Calendar, Utensils, ShieldCheck, CircleHelp, ChevronDown, LucideIcon } from 'lucide-react';

export interface FAQItem {
    id: string;
    title: string;
    icon?: LucideIcon;
    iconSvg?: React.ReactNode;
    content: string;
    theme?: 'yellow' | 'sky' | 'gray';
}

const defaultFaqs: FAQItem[] = [
    {
        id: 'schedule',
        title: 'Daily Schedule',
        icon: Calendar,
        content: "Our daily routine is structured to provide a balance of learning, play, and rest. Check our detailed schedules for each age group on the Parent Resources page.",
        theme: 'yellow'
    },
    {
        id: 'nutrition',
        title: 'Nutrition Plans',
        icon: Utensils,
        content: "We provide balanced, nutritious meals and snacks prepared fresh daily. We accommodate allergies and dietary restrictions to ensure every child eats safely and healthily.",
        theme: 'yellow'
    },
    {
        id: 'safety',
        title: 'Health & Safety',
        icon: ShieldCheck,
        content: "Your child's safety is our top priority. We maintain strict hygiene protocols, secure entry systems, and regular staff training on emergency procedures.",
        theme: 'yellow'
    },
    {
        id: 'faqs',
        title: 'FAQs',
        icon: CircleHelp,
        content: "Find answers to common questions about enrollment, tuition, hours of operation, and more in our comprehensive FAQ section.",
        theme: 'yellow'
    }
];

interface ResourcesAccordionProps {
    faqs?: FAQItem[];
    defaultColor?: string;
}

export default function ResourcesAccordion({ faqs = defaultFaqs, defaultColor = 'yellow' }: ResourcesAccordionProps) {
    const [openId, setOpenId] = useState<string | null>(null);

    const toggleAccordion = (id: string) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <div className="flex flex-col gap-4 animate-on-scroll delay-200 is-visible">
            {faqs.map((faq) => {
                const isOpen = openId === faq.id;
                const Icon = faq.icon;
                const theme = faq.theme || defaultColor;

                let activeBorderClass = 'border-yellow-400 bg-white shadow-md';
                let activeIconBgClass = 'bg-yellow-100 text-yellow-700';

                if (theme === 'sky') {
                    activeBorderClass = 'border-sky-400 bg-white shadow-md';
                    activeIconBgClass = 'bg-sky-100 text-sky-700';
                }

                return (
                    <div
                        key={faq.id}
                        className={`border rounded-xl transition-all duration-300 overflow-hidden ${isOpen ? activeBorderClass : 'border-gray-200 bg-gray-50 hover:bg-white/80'
                            }`}
                    >
                        <button
                            className="w-full flex items-center justify-between p-5 text-left"
                            onClick={() => toggleAccordion(faq.id)}
                            aria-expanded={isOpen}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`p-2 rounded-lg transition-colors ${isOpen ? activeIconBgClass : 'bg-gray-200 text-gray-500'
                                    }`}>
                                    {Icon && <Icon size={20} strokeWidth={2} />}
                                    {faq.iconSvg && !Icon && faq.iconSvg}
                                </div>
                                <span className="font-bold text-lg text-gray-800">{faq.title}</span>
                            </div>
                            <ChevronDown
                                size={24}
                                className={`text-gray-400 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : 'rotate-0'
                                    }`}
                            />
                        </button>
                        <div
                            className="overflow-hidden transition-all duration-300"
                            style={{ maxHeight: isOpen ? '500px' : '0' }}
                        >
                            <div className="p-5 pt-0 text-gray-600 border-t border-gray-100 mt-2">
                                {faq.content}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
