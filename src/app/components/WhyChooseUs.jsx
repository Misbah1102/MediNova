"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, HeartPulse, Users, Clock, ShieldPlus, Stethoscope, Star } from "lucide-react";

const items = [
  {
    title: "10+ Years Experience",
    icon: <HeartPulse className="w-8 h-8" />,
    description: "Decade of excellence in healthcare",
  },
  {
    title: "Qualified Nursing Staff",
    icon: <Users className="w-8 h-8" />,
    description: "Certified & experienced professionals",
  },
  {
    title: "24x7 Care & Support",
    icon: <Clock className="w-8 h-8" />,
    description: "Round-the-clock medical assistance",
  },
  {
    title: "Trusted by 500+ Families",
    icon: <ShieldPlus className="w-8 h-8" />,
    description: "Happy families & growing",
  },
  {
    title: "Professional Medical Care",
    icon: <Stethoscope className="w-8 h-8" />,
    description: "Advanced medical facilities",
  },
];

export default function WhyChooseUs() {
  const [index, setIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [itemsToShow, setItemsToShow] = useState(3);

  // Handle responsive items to show
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsToShow(1);
      } else if (window.innerWidth < 1024) {
        setItemsToShow(2);
      } else {
        setItemsToShow(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      next();
    }, 5000);

    return () => clearInterval(interval);
  }, [index, isAutoPlaying]);

  const next = () => {
    setIndex((prev) => (prev + 1) % items.length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goToSlide = (slideIndex) => {
    setIndex(slideIndex);
  };

  // Get visible items based on screen size
  const getVisibleItems = () => {
    const visibleItems = [];
    for (let i = 0; i < itemsToShow; i++) {
      const itemIndex = (index + i) % items.length;
      visibleItems.push({ ...items[itemIndex], originalIndex: itemIndex });
    }
    return visibleItems;
  };

  return (
    <section className="relative py-20 bg-gradient-to-br from-green-50 via-white to-blue-50 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-200 rounded-full mix-blend-blur filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-blur filter blur-3xl opacity-20 animate-pulse"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">

        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full mb-4">
            <Star className="w-4 h-4 text-green-600 fill-green-600" />
            <span className="text-sm font-semibold text-green-700 uppercase tracking-wide">Why Choose Us</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            Why Choose <span className="text-[#0F3D6E] font-bold">Medi</span><span className="text-green-600">Nova?</span>
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
            We set the standard for excellence in healthcare delivery with
            compassionate service and professional expertise
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-green-600 text-green-600 hover:text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 -ml-4 md:-ml-6"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-green-600 text-green-600 hover:text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 -mr-4 md:-mr-6"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Carousel Items */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4 md:px-8">
            {getVisibleItems().map((item, i) => (
              <div
                key={i}
                className="group relative bg-white rounded-2xl border-2 border-green-200 hover:border-green-600 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden"
              >
                <div className="p-6 md:p-8">
                  {/* Icon Container */}
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-green-100 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative w-16 h-16 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform duration-300 group-hover:shadow-lg mx-auto">
                      {item.icon}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold text-gray-800 group-hover:text-green-600 transition-colors duration-300 text-center mb-3">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-500 text-sm text-center leading-relaxed">
                    {item.description}
                  </p>

                  {/* Decorative Line */}
                  <div className="mt-5 w-12 h-0.5 bg-gradient-to-r from-green-400 to-green-600 mx-auto rounded-full group-hover:w-20 transition-all duration-300"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-10">
          {items.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`transition-all duration-300 rounded-full ${idx === index
                  ? "w-8 h-2 bg-green-600"
                  : "w-2 h-2 bg-gray-300 hover:bg-green-400"
                }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>


      </div>
    </section>  
  );
}