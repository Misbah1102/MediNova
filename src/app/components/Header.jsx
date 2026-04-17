"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    // Handle scroll effect for header background
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close menu when clicking a link
    const handleLinkClick = () => {
        setIsMenuOpen(false);
    };

    // const navLinks = [
    //     { name: "Home", href: "/", current: true },
    //     { name: "About", href: "#about" },
    //     { name: "Services", href: "/services" },
    //     { name: "Contact", href: "/contact" },
    // ];

    return (
        <>
            <header
                className={`fixed top-0 z-50 w-full transition-all duration-300 ${isScrolled
                    ? "bg-white/95 backdrop-blur-md shadow-lg"
                    : "bg-white shadow-sm"
                    }`}
            >
                <div className="w-full max-w-7xl mx-auto px-6 md:px-8 lg:px-10">
                    <div className="flex items-center justify-between h-[90px] md:h-[100px]">



                        <Link href="/" className="flex items-center">
                            <Image
                                src="/medi-nobg.png"
                                alt="Medinova"
                                width={160}
                                height={60}
                                className="object-contain"
                                priority
                            />
                        </Link>

                        {/* Desktop Navigation */}
                        {/* <nav className="hidden md:flex items-center gap-8 lg:gap-10">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-gray-700 hover:text-green-600 font-medium text-[15px] lg:text-base transition-all duration-200 relative group"
                                >
                                    {link.name}
                                    <span className="absolute inset-x-0 bottom-[-4px] h-0.5 bg-green-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"></span>
                                </Link>
                            ))}
                        </nav> */}

                        {/* Desktop Call Button */}
                        <div className="hidden md:block">
                            <a
                                href="tel:+917996054999"
                                className="group flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold px-6 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                                aria-label="Call Medinova Health Care Services"
                            >
                                <Phone className="w-4 h-4 transition-transform group-hover:scale-110 group-hover:rotate-12" />
                                <span>+91 7996054999</span>
                            </a>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                        >
                            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                <div
                    className={`md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-all duration-300 ${isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
                        }`}
                    onClick={() => setIsMenuOpen(false)}
                />

                {/* Mobile Menu Panel */}
                <div
                    className={`md:hidden fixed top-[70px] left-0 right-0 bg-white shadow-xl z-40 transition-transform duration-300 ease-out ${isMenuOpen ? "translate-x-0" : "-translate-x-full"
                        }`}
                >
                    <nav className="flex flex-col p-6 space-y-4">
                        {/* {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={handleLinkClick}
                                className="text-gray-800 hover:text-green-600 font-medium text-lg py-2 border-b border-gray-100 transition-colors duration-200"
                            >
                                {link.name}
                            </Link>
                        ))} */}

                        {/* Mobile Call Button */}
                        <a
                            href="tel:+917996054999"
                            onClick={handleLinkClick}
                            className="flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold px-6 py-3 rounded-full mt-4 shadow-md hover:shadow-lg transition-all duration-300 active:scale-95"
                            aria-label="Call Medinova Health Care Services"
                        >
                            <Phone className="w-5 h-5" />
                            <span>Call Now: +91 7996054999</span>
                        </a>
                    </nav>
                </div>
            </header>

            {/* Spacer to prevent content hiding under fixed header */}
            <div className="h-[70px] md:h-[80px]" />
        </>
    );
}