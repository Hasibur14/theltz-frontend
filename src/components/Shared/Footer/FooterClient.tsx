"use client";

import Container from "@/components/Container/Container";
import AOS from "aos";
import "aos/dist/aos.css";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { CiLocationOn } from "react-icons/ci";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaRegCopyright,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";
import { FaX } from "react-icons/fa6";
import { IoLogoApple } from "react-icons/io";
import { IoCallOutline, IoMailOutline } from "react-icons/io5";
import backgroundImg from "../../../../public/assets/footer1.png";
import googlePlayStore from "../../../../public/assets/google-play.png";
import ltzLogo from "../../../../public/assets/ltz-logo.png";
import { ContactData } from "@/types/contactDataTypes";
import BackToTop from "../BackToTop/BackToTop";

interface ContactUsProps {
  contactInfo: ContactData;
}

const FooterClient = ({ contactInfo }: ContactUsProps) => {
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
      offset: 100,
    });

    return () => {
      AOS.refresh();
    };
  }, []);

  const {
    customerSupportNo,
    email,
    address,
    googleMapsLink,
    playStoreLink,
    appStoreLink,
    socialLinks,
  } = contactInfo;

  const {
    facebook = "",
    instagram = "",
    tiktok = "",
    linkedin = "",
    twitter = "",
    youtube = "",
  } = socialLinks || {};

  return (
    <footer className="relative text-white font-open_sans bg-primary-dark">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src={backgroundImg}
          alt="Background pattern"
          fill
          className="object-cover object-center"
          priority={false}
          quality={80}
          placeholder="blur"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/95 via-primary-dark/90 to-second-dark/90" />
      </div>

      <Container>
        {/* Main Content */}
        <div className="relative z-10  pt-16 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
            {/* Left Section - Brand & Address - 2/5 (40%) */}
            <div className="lg:col-span-2 space-y-7">
              {/* Brand Logo */}
              <div data-aos="fade-up" data-aos-delay="100">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2.5 hover:opacity-90 transition-opacity group"
                >
                  <Image
                    src={ltzLogo}
                    alt="THE LTZ"
                    width={120}
                    height={40}
                    className=""
                  />
                  <h2 className="uppercase text-2xl font-bold font-poppins tracking-wide">
                    The London Training Zone
                  </h2>
                </Link>
              </div>

              <div className="space-y-4 max-w-md">
                <div
                  className="flex items-start gap-3 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors duration-300"
                  data-aos="fade-up"
                  data-aos-delay="150"
                >
                  <CiLocationOn className="text-xl mt-0.5 text-second flex-shrink-0" />
                  <Link
                    href={googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-second  transition-colors duration-300"
                  >
                    {address}
                  </Link>
                </div>

                <div
                  className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors duration-300"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  <IoCallOutline className="text-second " />
                  <Link
                    href={`tel:${customerSupportNo}`}
                    className="text-gray-300 hover:text-second  transition-colors duration-300"
                  >
                    {customerSupportNo}
                  </Link>
                </div>

                <div
                  className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors duration-500"
                  data-aos="fade-up"
                  data-aos-delay="250"
                >
                  <IoMailOutline className="text-second " />
                  <Link
                    href={`mailto:${email}`}
                    className="text-gray-300 hover:text-second  transition-colors duration-300"
                  >
                    {email}
                  </Link>
                </div>
              </div>
            </div>

            {/* Middle Section - Navigation Links - 1/5 (20%) */}
            <div className="lg:col-span-1 lg:justify-self-center">
              <h3
                className="font-semibold mb-7 text-lg tracking-wide pb-1"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                Quick Links
              </h3>
              <ul className="space-y-4 text-sm">
                <li data-aos="fade-up" data-aos-delay="250">
                  <Link
                    href="/"
                    className="text-white/85 hover:text-white hover:translate-x-1 transition-all duration-200 inline-flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d61313] mr-3 group-hover:w-3 transition-all duration-200"></span>
                    Home
                  </Link>
                </li>
                <li data-aos="fade-up" data-aos-delay="300">
                  <Link
                    href="/products"
                    className="text-white/85 hover:text-white hover:translate-x-1 transition-all duration-200 inline-flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-second mr-3 group-hover:w-5 transition-all duration-200"></span>
                    Products
                  </Link>
                </li>
                <li data-aos="fade-up" data-aos-delay="350">
                  <Link
                    href="/about-us"
                    className="text-white/85 hover:text-white hover:translate-x-1 transition-all duration-200 inline-flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-second mr-3 group-hover:w-5 transition-all duration-200"></span>
                    About Us
                  </Link>
                </li>
                <li data-aos="fade-up" data-aos-delay="400">
                  <Link
                    href="/contact-us"
                    className="text-white/85 hover:text-white hover:translate-x-1 transition-all duration-200 inline-flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-second mr-3 group-hover:w-5 transition-all duration-200"></span>
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Right Section - Social & App Store Links - 2/5 (40%) */}
            <div className="lg:col-span-2 space-y-10 lg:justify-self-end">
              {/* Social Links Section */}
              <div>
                <h3
                  className="font-semibold text-lg mb-7 tracking-wide pb-1"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  Connect With Us
                </h3>
                <div className="flex flex-wrap gap-4" data-aos="zoom-in">
                  <a
                    href={facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-md bg-[#1877F2] text-white hover:bg-white hover:text-[#1877F2] transition-all duration-700 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-[#1877F2]/30"
                    aria-label="Facebook"
                  >
                    <FaFacebookF className="text-xl" />
                  </a>
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-md bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white hover:bg-white hover:bg-none hover:text-rose-600 transition-all duration-700 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-[#DD2A7B]/30"
                    aria-label="Instagram"
                  >
                    <FaInstagram className="text-xl" />
                  </a>
                  <a
                    href={tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-md bg-[#000000] text-white hover:bg-white hover:text-[#000000] transition-all duration-700 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-[#000000]/30"
                    aria-label="TikTok"
                  >
                    <FaTiktok className="text-xl" />
                  </a>
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-md bg-[#0A66C2] text-white hover:bg-white hover:text-[#0A66C2] transition-all duration-700 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0A66C2]/30"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedinIn className="text-xl" />
                  </a>
                  <a
                    href={twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-md bg-[#02203d] text-white hover:bg-white hover:text-black transition-all duration-700 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0A66C2]/30"
                    aria-label="x"
                  >
                    <FaX className="text-xl" />
                  </a>
                  <a
                    href={youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-md bg-[#c20a6f] text-white hover:bg-white hover:text-[#c20a6f] transition-all duration-700 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0A66C2]/30"
                    aria-label="youtube"
                  >
                    <FaYoutube className="text-xl" />
                  </a>
                </div>
              </div>

              {/* App Store Buttons */}
              <div className="max-w-sm">
                <h3
                  className="font-semibold text-lg mb-7 tracking-wide pb-3"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  Download Our Apps
                </h3>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href={appStoreLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-black/50 hover:bg-white text-white hover:text-gray-900 px-2 py-3 rounded-lg inline-flex items-center gap-3 transition-all duration-700 hover:scale-[1.03] hover:shadow-xl"
                    data-aos="zoom-in"
                    data-aos-delay="300"
                  >
                    <IoLogoApple size={40} className="flex-shrink-0" />
                    <div className="text-left">
                      <p className="text-xs text-white/80 group-hover:text-gray-600 mb-0.5">
                        Download on the
                      </p>
                      <p className="text-lg font-semibold">App Store</p>
                    </div>
                  </Link>

                  <Link
                    href={playStoreLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-black/50 hover:bg-white text-white hover:text-gray-900 px-4 py-3 rounded-lg inline-flex items-center gap-3 transition-all duration-700 hover:scale-[1.03] hover:shadow-xl"
                    data-aos="zoom-in"
                    data-aos-delay="350"
                  >
                    <Image
                      src={googlePlayStore}
                      alt="Play store"
                      width={35}
                      height={35}
                    />
                    <div className="text-left">
                      <p className="text-xs text-white/80 group-hover:text-gray-600 mb-0.5 uppercase">
                        Get it on
                      </p>
                      <p className="text-md font-semibold">Google Play</p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Divider & Copyright */}
          <div className="border-t border-white/40 mt-16 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-gray-300 flex items-center gap-1 text-sm">
                <FaRegCopyright className="text-md" /> {currentYear}
                <span>The London Training Zone - All rights reserved.</span>
              </div>

              {/* Footer Bottom Links */}
              <div className="flex gap-6 text-sm text-white/70">
                <Link
                  href="/privacy-policy"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms-conditions"
                  className="hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
      <BackToTop />
    </footer>
  );
};

export default FooterClient;
