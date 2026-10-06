import Link from 'next/link';
import ProgramsTabs from '@/components/ProgramsTabs';
import ResourcesAccordion from '@/components/ResourcesAccordion';
import TestimonialSlider from '@/components/TestimonialSlider';
import { ShieldCheck, Star, ArrowRight, FileText } from 'lucide-react';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#5ABFF2]">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-yellow-300/20 rounded-full blur-3xl"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2 text-center lg:text-left text-white">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 font-heading animate-on-scroll is-visible">
                Welcome to <br /><span className="text-yellow-300">Dammy&apos;s Daycare</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-white/90 font-light animate-on-scroll delay-100 is-visible">
                Where Safety, Learning, and Fun Come Together. Providing a safe and nurturing environment for your child&apos;s early years.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-on-scroll delay-200 is-visible">
                <Link href="/book-a-tour" className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-lg font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 text-center">
                  Book a Tour
                </Link>
                <Link href="/about-us" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border-2 border-white text-white text-lg font-bold py-4 px-8 rounded-full shadow-lg transition-all text-center">
                  Learn More About Us
                </Link>
              </div>
            </div>
            <div className="lg:w-1/2 relative animate-on-scroll delay-300 is-visible">
              <div className="relative rounded-3xl overflow-hidden border-8 border-white/30 shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                <img alt="Children playing" className="w-full h-full object-cover aspect-[4/3]" src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg flex items-center gap-3 animate-bounce duration-[3000ms]">
                <div className="bg-green-100 p-2 rounded-full text-green-600">
                  <ShieldCheck size={24} />
                </div>
                <span className="font-bold text-gray-700">Certified Safe</span>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block h-16 sm:h-24 w-full fill-white">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4 animate-on-scroll is-visible">
                <img className="rounded-2xl shadow-lg w-full h-48 object-cover mt-8" alt="Teacher reading" src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600" />
                <img className="rounded-2xl shadow-lg w-full h-64 object-cover" alt="Kids playing" src="https://images.unsplash.com/photo-1506878206813-92402b8ded23?auto=format&fit=crop&q=80&w=600" />
              </div>
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2">
              <span className="inline-block py-1 px-3 rounded-full bg-sky-100 text-sky-600 text-sm font-bold mb-4 animate-on-scroll is-visible">Our Mission</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 font-heading animate-on-scroll delay-100 is-visible">Caring for Tomorrow&apos;s Leaders</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed animate-on-scroll delay-200 is-visible">
                Dammy&apos;s Daycare is dedicated to fostering growth, safety, and joy in children between 6 months and 5 years old. We believe every child deserves the best start in life, and our nurturing environment is designed to spark creativity and confidence.
              </p>
              <ul className="space-y-4 mb-8 animate-on-scroll delay-300 is-visible">
                {[
                  "Safe and secure facility with monitored entry",
                  "Certified and compassionate caregivers",
                  "Age-appropriate learning curriculum",
                  "Healthy meals and nutrition focused"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-700">
                    <div className="bg-yellow-100 p-1 rounded-full text-yellow-600">
                      <Star size={16} strokeWidth={2} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/about-us" className="flex items-center gap-2 text-sky-500 font-bold hover:text-sky-600 transition-colors group w-fit">
                Learn More
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-24 bg-gradient-to-b from-[#5ABFF2]/10 to-[#F8C537]/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 animate-on-scroll is-visible">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-heading">Programs Tailored for Every Age</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From their first steps to their first day of school, we have a program designed to support your child&apos;s unique developmental stage.
            </p>
          </div>
          <ProgramsTabs />
          <div className="text-center mt-12 animate-on-scroll delay-300 is-visible">
            <Link href="/programs" className="bg-white border-2 border-sky-400 text-sky-500 hover:bg-sky-50 font-bold py-3 px-8 rounded-full transition-colors inline-block">
              Explore All Programs
            </Link>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="py-20 bg-white relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-yellow-50/50 -z-10 rounded-l-[100px]"></div>
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-5/12 animate-on-scroll is-visible">
              <span className="text-yellow-500 font-bold tracking-wider uppercase text-sm">Parent Corner</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-6 font-heading">Helpful Resources for Parents</h2>
              <p className="text-gray-600 mb-8 text-lg">
                We believe in full transparency and partnership with our parents. Here you can find everything you need to know about our daily operations and guidelines.
              </p>

              <div className="bg-sky-50 p-6 rounded-2xl border border-sky-100 mb-8 animate-on-scroll delay-100 is-visible">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-sky-500 p-3 rounded-full text-white">
                    <FileText size={24} strokeWidth={2} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Parent Handbook</h4>
                    <p className="text-sm text-gray-500">Comprehensive guide for new families</p>
                  </div>
                </div>
                <Link href="/parent-resources#downloads" className="w-full block text-center bg-white text-sky-600 font-bold py-2 rounded-lg border border-sky-200 hover:bg-sky-50 transition-colors">
                  View Handbook &amp; Guides
                </Link>
              </div>

              <Link href="/parent-resources" className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-8 rounded-full transition-colors shadow-md inline-block text-center">
                Explore All Resources
              </Link>
            </div>

            <div className="lg:w-7/12">
              <ResourcesAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-sky-50">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 font-heading animate-on-scroll is-visible">What Our Parents Are Saying</h2>
          <TestimonialSlider />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="animate-on-scroll is-visible">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 font-heading">Ready to Join Our Daycare Family?</h2>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Schedule a tour today to see why Dammy&apos;s Daycare is the perfect place for your child to grow, learn, and play.
            </p>
            <Link href="/book-a-tour" className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-xl font-bold py-5 px-12 rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 inline-block">
              Book a Tour Now
            </Link>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-64 h-64 bg-sky-100 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 opacity-60"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-100 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 opacity-60"></div>
      </section>
    </>
  );
}
