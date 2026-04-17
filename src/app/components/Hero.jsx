"use client";

import { useState } from "react";

const HomeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const ElderIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="7" r="4"/>
    <path d="M5.5 21a8.38 8.38 0 0113 0"/>
    <line x1="12" y1="14" x2="12" y2="17"/>
    <line x1="10" y1="19" x2="14" y2="19"/>
  </svg>
);

const SurgeryIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8.56 2.9A7 7 0 0119 15h-3"/>
    <path d="M10.46 21.1A7 7 0 015 10v3"/>
    <circle cx="12" cy="12" r="2"/>
  </svg>
);

const MedIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22V2M2 12h20" />
  </svg>
);

const LockIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2"/>
    <path d="M7 11V7a5 5 0 0110 0v4"/>
  </svg>
);

export default function MedinovaHero() {
  const [otpSent, setOtpSent] = useState(false);
  const [form, setForm] = useState({ name: "", mobile: "", otp: "", query: "" });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSendOtp = () => {
    if (form.mobile.length >= 10) setOtpSent(true);
  };

  const handleSubmit = () => {
    alert("Thank you! We will reach out to you shortly.");
  };

  const services = [
    { icon: <HomeIcon />, label: "Home Nursing" },
    { icon: <ElderIcon />, label: "Elder Care" },
    { icon: <SurgeryIcon />, label: "Post-Surgery" },
    { icon: <MedIcon />, label: "Medication Support" },
  ];

  const stats = [
    { num: "500+", label: "Patients Served" },
    { num: "24×7", label: "Availability" },
    { num: "100+", label: "Trained Nurses" },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-blue-50 flex items-center pt-6 pb-16 px-6" >
      <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-10 items-center">

        {/* ── LEFT: SVG Nurse Illustration ── */}
        <div className="hidden md:flex justify-center items-center relative">
          <svg
            width="220"
            height="290"
            viewBox="0 0 220 290"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <style>{`
              .ecg { stroke-dasharray: 220; stroke-dashoffset: 220; animation: drawEcg 2s ease forwards 0.4s; }
              @keyframes drawEcg { to { stroke-dashoffset: 0; } }
            `}</style>

            <circle cx="110" cy="145" r="105" fill="#d1fae5" opacity="0.5" />

            {/* Uniform */}
            <rect x="73" y="135" width="74" height="112" rx="13" fill="#15803d" />
            <path d="M99 135 L110 153 L121 135" fill="#14532d" />
            <rect x="107" y="135" width="6" height="52" rx="2" fill="white" opacity="0.1" />

            {/* Head */}
            <ellipse cx="110" cy="112" rx="27" ry="29" fill="#fcd9ae" />
            <path d="M83 106 Q86 78 110 76 Q134 78 137 106 Q130 88 110 86 Q90 88 83 106Z" fill="#3b1f12" />

            {/* Cap */}
            <rect x="91" y="78" width="38" height="14" rx="3" fill="white" />
            <rect x="104" y="78" width="12" height="6" rx="1.5" fill="#22c55e" />

            {/* Eyes */}
            <ellipse cx="100" cy="114" rx="3.2" ry="3.8" fill="#e8a87c" />
            <ellipse cx="120" cy="114" rx="3.2" ry="3.8" fill="#e8a87c" />
            <ellipse cx="100" cy="113" rx="1.6" ry="2" fill="#3b1f12" />
            <ellipse cx="120" cy="113" rx="1.6" ry="2" fill="#3b1f12" />
            <path d="M103 124 Q110 130 117 124" stroke="#b07040" strokeWidth="1.5" fill="none" strokeLinecap="round" />

            {/* Stethoscope */}
            <path d="M95 135 Q84 144 84 155 Q84 166 93 168 Q102 170 104 162" stroke="#14532d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="104" cy="164" r="5.5" fill="#14532d" />
            <circle cx="104" cy="164" r="3" fill="#22c55e" />

            {/* Cross badge */}
            <rect x="113" y="154" width="18" height="18" rx="4" fill="#22c55e" />
            <rect x="120.5" y="157" width="3" height="12" rx="1" fill="white" />
            <rect x="116" y="161.5" width="12" height="3" rx="1" fill="white" />

            {/* Left arm + clipboard */}
            <path d="M73 145 Q55 154 57 172 Q59 182 67 184" stroke="#fcd9ae" strokeWidth="14" fill="none" strokeLinecap="round" />
            <path d="M73 145 Q55 154 57 172 Q59 182 67 184" stroke="#15803d" strokeWidth="11" fill="none" strokeLinecap="round" />
            <rect x="48" y="180" width="32" height="42" rx="5" fill="white" stroke="#d1d5db" strokeWidth="1" />
            <rect x="52" y="187" width="24" height="2" rx="1" fill="#d1d5db" />
            <rect x="52" y="193" width="20" height="2" rx="1" fill="#d1d5db" />
            <rect x="52" y="199" width="22" height="2" rx="1" fill="#d1d5db" />
            <rect x="52" y="205" width="14" height="2" rx="1" fill="#22c55e" />

            {/* Right arm */}
            <path d="M147 150 Q162 158 160 172" stroke="#fcd9ae" strokeWidth="12" fill="none" strokeLinecap="round" />
            <path d="M147 150 Q162 158 160 172" stroke="#15803d" strokeWidth="9" fill="none" strokeLinecap="round" />

            {/* Legs */}
            <rect x="83" y="242" width="20" height="42" rx="7" fill="#15803d" />
            <rect x="117" y="242" width="20" height="42" rx="7" fill="#15803d" />
            <rect x="80" y="276" width="25" height="13" rx="6" fill="white" />
            <rect x="115" y="276" width="25" height="13" rx="6" fill="white" />

            {/* ECG */}
            <polyline
              className="ecg"
              points="5,240 28,240 40,218 52,252 64,220 76,240 110,240 220,240"
              stroke="#22c55e"
              strokeWidth="2.2"
              fill="none"
            />
          </svg>

          {/* Floating badges */}
          <div className="absolute top-4 -right-2 bg-white rounded-xl px-3 py-2 shadow-lg text-xs font-semibold text-green-800 flex items-center gap-2 animate-bounce">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
            Available 24×7
          </div>
          <div
            className="absolute bottom-10 -left-2 bg-white rounded-xl px-3 py-2 shadow-lg text-xs font-semibold text-green-800 flex items-center gap-2 animate-bounce"
            style={{ animationDelay: "0.4s" }}
          >
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
            500+ Patients Served
          </div>
        </div>

        {/* ── MIDDLE: Content ── */}
        <div>
          {/* Live badge */}
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 text-xs font-semibold px-4 py-1.5 rounded-full border border-green-200 mb-4">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Expert Healthcare Provider
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
            Trusted{" "}
            <span className="text-green-700">Nursing Care</span>
            <br />& Home Health Services
          </h1>

          <p className="text-sm italic text-gray-400 border-l-4 border-green-400 pl-3 mb-5">
            "We care for your loved ones like our own family"
          </p>

          {/* Service pills */}
          <div className="flex flex-wrap gap-2 mb-6">
            {services.map((s) => (
              <span
                key={s.label}
                className="inline-flex items-center gap-1.5 bg-white border border-green-200 text-green-800 text-xs font-medium px-3 py-1.5 rounded-full"
              >
                {s.icon} {s.label}
              </span>
            ))}
          </div>

          {/* Stats */}
          <div className="flex gap-6 pt-4 border-t border-green-100">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-xl font-extrabold text-green-700">{s.num}</p>
                <p className="text-xs text-gray-400 font-medium mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: Contact Form ── */}
        <div className="relative bg-gradient-to-b from-green-800 to-green-950 rounded-2xl p-7 shadow-2xl overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/5" />
          <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-white/5" />

          <div className="relative z-10">
            <p className="text-white text-sm font-semibold text-center mb-5 leading-relaxed">
              Please drop your details.{" "}
              <span className="text-green-300">We'll reach out shortly.</span>
            </p>

            <input
              type="text"
              name="name"
              placeholder="Your Full Name *"
              value={form.name}
              onChange={handleChange}
              className="w-full mb-3 px-4 py-2.5 rounded-xl bg-white/90 text-gray-800 text-sm placeholder-gray-400 outline-none focus:ring-2 focus:ring-green-400 transition"
            />

            <input
              type="tel"
              name="mobile"
              placeholder="Mobile Number *"
              value={form.mobile}
              onChange={handleChange}
              className="w-full mb-3 px-4 py-2.5 rounded-xl bg-white/90 text-gray-800 text-sm placeholder-gray-400 outline-none focus:ring-2 focus:ring-green-400 transition"
            />

            <div className="flex gap-2 mb-3">
              <input
                type="text"
                name="otp"
                placeholder="Enter OTP"
                value={form.otp}
                onChange={handleChange}
                className="flex-1 px-4 py-2.5 rounded-xl bg-white/90 text-gray-800 text-sm placeholder-gray-400 outline-none focus:ring-2 focus:ring-green-400 transition"
              />
              <button
                onClick={handleSendOtp}
                className={`px-4 py-2.5 rounded-xl text-white text-sm font-bold transition active:scale-95 ${
                  otpSent
                    ? "bg-green-600 cursor-default"
                    : "bg-green-500 hover:bg-green-400"
                }`}
              >
                {otpSent ? "✓ Sent" : "Send OTP"}
              </button>
            </div>

            <textarea
              name="query"
              placeholder="Comment / Query"
              rows={3}
              value={form.query}
              onChange={handleChange}
              className="w-full mb-4 px-4 py-2.5 rounded-xl bg-white/90 text-gray-800 text-sm placeholder-gray-400 outline-none focus:ring-2 focus:ring-green-400 transition resize-none"
            />

            <button
              onClick={handleSubmit}
              className="w-full py-3 bg-white text-green-800 font-bold text-sm rounded-xl hover:bg-green-50 transition active:scale-95"
            >
              Submit Enquiry
            </button>

            <p className="text-center text-white/40 text-xs mt-3 flex items-center justify-center gap-1.5">
              <LockIcon /> 100% confidential. No spam.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}