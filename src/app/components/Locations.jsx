"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, Phone, Clock, ChevronLeft, ChevronRight } from "lucide-react";

const locations = [
  {
    name: "Virar",
    fullName: "Medinova Care - Virar",
    address: "Virar West, Maharashtra",
    image: "/loc1.jpg",
    phone: "+91 7996054999",
    timing: "24/7 Available",
  },
  {
    name: "Mumbai",
    fullName: "Home Nursing - Mumbai",
    address: "Mumbai, Maharashtra",
    image: "/loc2.jpg",
    phone: "+91 7996054999",
    timing: "24/7 Available",
  },
  {
    name: "Thane",
    fullName: "Elder Care - Thane",
    address: "Thane, Maharashtra",
    image: "/loc3.jpg",
    phone: "+91 7996054999",
    timing: "24/7 Available",
  },
  {
    name: "Navi Mumbai",
    fullName: "Patient Care - Navi Mumbai",
    address: "Navi Mumbai, Maharashtra",
    image: "/loc4.jpg",
    phone: "+91 7996054999",
    timing: "24/7 Available",
  },
  {
    name: "Pune",
    fullName: "24x7 Nursing - Pune",
    address: "Pune, Maharashtra",
    image: "/loc5.jpg",
    phone: "+91 7996054999",
    timing: "24/7 Available",
  },
];

export default function Locations() {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % locations.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + locations.length) % locations.length);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Our Service <span className="text-green-600">Locations</span>
          </h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Professional healthcare services available across Maharashtra
          </p>
        </div>

        {/* Location Showcase */}
        <div className="relative">
          {/* Main Content */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid md:grid-cols-2">
              
              {/* Image Section */}
              <div className="relative h-80 md:h-full min-h-[400px]">
                <Image
                  src={locations[current].image}
                  alt={locations[current].fullName}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/20"></div>
              </div>

              {/* Info Section */}
              <div className="p-8 md:p-10">
                {/* Location Name */}
                <div className="inline-block bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-semibold mb-4">
                  {locations[current].name}
                </div>
                
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                  {locations[current].fullName}
                </h3>
                
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 text-gray-600">
                    <MapPin className="w-5 h-5 text-green-600" />
                    <span>{locations[current].address}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Clock className="w-5 h-5 text-green-600" />
                    <span>{locations[current].timing}</span>
                  </div>
                </div>

                <a
                  href={`tel:${locations[current].phone}`}
                  className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105"
                >
                  <Phone className="w-4 h-4" />
                  Call Now: {locations[current].phone}
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 bg-white hover:bg-green-600 text-green-600 hover:text-white p-2 rounded-full shadow-lg transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 bg-white hover:bg-green-600 text-green-600 hover:text-white p-2 rounded-full shadow-lg transition-all duration-300"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Location Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {locations.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === current ? "w-8 bg-green-600" : "w-2 bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}