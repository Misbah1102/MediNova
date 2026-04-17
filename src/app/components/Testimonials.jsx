"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const testimonials = [
  {
    text: "Medinova ne meri family ko bahut support diya. Nursing staff bahut caring aur professional hai. Truly feels like home care.",
    name: "Rohit Sharma",
    role: "Patient Family",
    rating: 5,
    location: "Mumbai",
  },
  {
    text: "Excellent service and 24x7 support. Staff is well trained and very responsive in emergencies. Highly recommended.",
    name: "Neha Verma",
    role: "Client",
    rating: 5,
    location: "Thane",
  },
  {
    text: "Recovery care ke liye Medinova best hai. Proper attention aur hygiene maintain hota hai.",
    name: "Amit Patel",
    role: "Patient",
    rating: 5,
    location: "Virar",
  },
  {
    text: "Elder care service outstanding hai. Mere parents safe aur comfortable feel karte hain.",
    name: "Pooja Mehta",
    role: "Daughter of Patient",
    rating: 4,
    location: "Navi Mumbai",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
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

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const getVisibleItems = () => {
    const visible = [];
    for (let i = 0; i < itemsToShow; i++) {
      const itemIndex = (index + i) % testimonials.length;
      visible.push(testimonials[itemIndex]);
    }
    return visible;
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full mb-4">
            <Quote className="w-4 h-4 text-green-600" />
            <span className="text-sm font-semibold text-green-700 uppercase tracking-wide">Testimonials</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            What Our <span className="text-green-600">Clients Say</span>
          </h2>
          
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
            Trusted by hundreds of families across Maharashtra
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-green-600 text-green-600 hover:text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 -ml-4 md:-ml-6 border border-gray-200"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-green-600 text-green-600 hover:text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 -mr-4 md:-mr-6 border border-gray-200"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4 md:px-8">
            {getVisibleItems().map((item, i) => (
              <div
                key={i}
                className="group relative bg-white rounded-2xl border-2 border-green-100 hover:border-green-400 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                {/* Quote Icon Background */}
                <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                  <Quote className="w-12 h-12 text-green-600" />
                </div>

                <div className="p-6 md:p-8">
                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className={`w-4 h-4 ${
                          idx < item.rating
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-gray-700 text-base leading-relaxed mb-6 italic">
                    "{item.text}"
                  </p>

                  {/* User Info */}
                  <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                      {item.name.charAt(0)}
                    </div>

                    <div className="flex-1">
                      <p className="font-bold text-gray-800">
                        {item.name}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <p className="text-green-600 text-xs font-semibold">
                          {item.role}
                        </p>
                        <span className="text-gray-300 text-xs">•</span>
                        <p className="text-gray-500 text-xs">
                          {item.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-10">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setIndex(idx)}
              className={`transition-all duration-300 rounded-full ${
                idx === index
                  ? "w-8 h-2 bg-green-600"
                  : "w-2 h-2 bg-gray-300 hover:bg-green-400"
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}