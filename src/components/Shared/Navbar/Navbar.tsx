"use client";

import Container from "@/components/Container/Container";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import brandLogo from "../../../../public/assets/ltz-logo.png";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "About Us", path: "/about-us" },
    { name: "Contact Us", path: "/contact-us" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => pathname === path;

  return (
    <>
      {/* Scrolling Navbar - Appears/Disappears with smooth animation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-1000 ${
          isScrolled
            ? "top-0 opacity-100 translate-y-0 ease-out"
            : "-top-32 opacity-0 -translate-y-full pointer-events-none ease-in"
        }`}
      >
        <div className="bg-gradient-to-r from-[#1A0033] to-[#0B1F6B] backdrop-blur-xs">
          <Container>
            <div className="flex justify-between items-center h-16 md:h-20">
              {/* Brand Logo */}
              <Link
                href="/"
                className="flex items-center gap-2 hover:opacity-90 transition-opacity"
              >
                <Image
                  src={brandLogo}
                  alt="THE LTX"
                  width={90}
                  height={30}
                  className="py-1"
                />
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden md:flex md:items-center md:space-x-5 lg:space-x-10">
                {navItems?.map((item) => (
                  <Link
                    key={item.name}
                    href={item.path}
                    className={`relative uppercase py-2 text-gray-100 text-sm font-medium transition-colors duration-300 group ${
                      isActive(item.path)
                        ? "text-gray-100"
                        : "hover:text-gray-300"
                    }`}
                  >
                    {item.name}
                    {/* Bottom border animation */}
                    <span
                      className={`absolute bottom-0 left-0 w-full h-1 rounded-full bg-gray-300 transform origin-left transition-transform duration-300 ease-out ${
                        isActive(item.path)
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    ></span>
                  </Link>
                ))}
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="text-gray-100 hover:text-gray-300 focus:outline-none focus:text-gray-300"
                  aria-label="Toggle menu"
                >
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    {isMobileMenuOpen ? (
                      <path d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path d="M4 6h16M4 12h16M4 18h16" />
                    )}
                  </svg>
                </button>
              </div>
            </div>
          </Container>

          {/* Mobile Menu */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
              isMobileMenuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="px-2 pt-2 pb-3 space-y-1 bg-black border-t border-gray-800">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 text-gray-100 text-base font-medium transition-colors duration-200 relative ${
                    isActive(item.path) ? "bg-gray-900" : "hover:bg-gray-900"
                  }`}
                >
                  {item.name}
                  {/* Active indicator for mobile */}
                  {isActive(item.path) && (
                    <span className="absolute left-0 top-0 bottom-0 w-1 bg-white"></span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Static Navbar (Always visible at top) */}
      <nav className="w-full bg-gradient-to-r from-[#1A0033] to-[#0B1F6B] backdrop-blur-xl relative z-40">
        <Container>
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Brand Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 hover:opacity-90 transition-opacity"
            >
              <Image
                src={brandLogo}
                alt="THE LTX"
                width={90}
                height={40}
                className="py-1"
              />
              {/* <h2 className="uppercase text-4xl font-bold font-poppins">
                {" "}
                THE LTZ
              </h2> */}
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex md:items-center md:space-x-5 lg:space-x-10">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.path}
                  className={`relative uppercase  py-2 text-gray-100 text-xs lg:text-sm font-medium transition-colors duration-300 group ${
                    isActive(item.path)
                      ? "text-gray-100"
                      : "hover:text-gray-300"
                  }`}
                >
                  {item.name}
                  {/* Bottom border animation */}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-1 rounded-full bg-gray-300 transform origin-left transition-transform duration-300 ease-out ${
                      isActive(item.path)
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  ></span>
                </Link>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-100 hover:text-gray-300 focus:outline-none focus:text-gray-300"
                aria-label="Toggle menu"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {isMobileMenuOpen ? (
                    <path d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </Container>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
            isMobileMenuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 bg-black border-t border-gray-800">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 text-gray-100 text-base font-medium transition-colors duration-200 relative ${
                  isActive(item.path) ? "bg-gray-900" : "hover:bg-gray-900"
                }`}
              >
                {item.name}
                {/* Active indicator for mobile */}
                {isActive(item.path) && (
                  <span className="absolute left-0 top-0 bottom-0 w-1 bg-white"></span>
                )}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
