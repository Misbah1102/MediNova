import { Heart, UserPlus, Activity, Stethoscope, Brain, Home } from "lucide-react";

const services = [
  {
    title: "Home Nursing Care",
    icon: <Home className="w-8 h-8" />,
    description: "Professional nursing care at your doorstep"
  },
  {
    title: "Elderly Care Support",
    icon: <UserPlus className="w-8 h-8" />,
    description: "Compassionate support for seniors"
  },
  {
    title: "Post-Surgery Care",
    icon: <Stethoscope className="w-8 h-8" />,
    description: "Recovery assistance after surgery"
  },
  {
    title: "Chronic Disease Care",
    icon: <Activity className="w-8 h-8" />,
    description: "Managing long-term health conditions"
  },
  {
    title: "Mental Health Support",
    icon: <Brain className="w-8 h-8" />,
    description: "Emotional and psychological wellness"
  },
  {
    title: "Personal Care Assistance",
    icon: <Heart className="w-8 h-8" />,
    description: "Daily living support with dignity"
  },
];

export default function AboutServices() {
  return (
    <section className="bg-gradient-to-b from-gray-50 to-white py-12" id="about">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Heading Section */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full mb-3">
            <Heart className="w-4 h-4 text-green-600" />
            <span className="text-sm font-semibold text-green-700 uppercase tracking-wide">Our Services</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            About <span className="text-[#0F3D6E]">Medi</span><span className="text-green-600">Nova</span>
          </h2>

          <p className="mt-3 text-gray-600 text-base md:text-lg leading-relaxed">
            Medinova provides professional home nursing and healthcare services
            designed to support patients and elderly individuals with compassion
            and expertise. Our focus is on personalized care, recovery, and
            improving quality of life.
          </p>
        </div>

        {/* Services Grid - Two Column Layout */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-green-200 overflow-hidden"
            >
              <div className="flex items-start gap-5 p-5">
                {/* Icon Container */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-50 to-green-100 rounded-xl flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform duration-300 group-hover:shadow-md">
                    {service.icon}
                  </div>
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-lg md:text-xl font-bold text-gray-800 group-hover:text-green-700 transition-colors duration-200">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}