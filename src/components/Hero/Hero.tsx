"use client";

import { HeroItem } from "@/types/heroDataType";
import Image from "next/image";
import Link from "next/link";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { IoLogoApple } from "react-icons/io";
import googlePlayStore from "../../../public/assets/google-play.png";
import backgroundImage from "../../../public/assets/hero_background123.jpg";
import Container from "../Container/Container";
import "./hero.css";

interface HeroSectionProps {
  heroData: HeroItem[];
}

const HeroSection: React.FC<HeroSectionProps> = ({ heroData }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Minimum swipe distance (px)
  const minSwipeDistance = 50;

  const handleNextSlide = useCallback(() => {
    if (!isTransitioning && heroData.length > 0) {
      setIsTransitioning(true);
      setCurrentSlide((prev) => (prev + 1) % heroData.length);
      setTimeout(() => setIsTransitioning(false), 900);
    }
  }, [isTransitioning, heroData.length]);

  const handlePrevSlide = useCallback(() => {
    if (!isTransitioning && heroData.length > 0) {
      setIsTransitioning(true);
      setCurrentSlide((prev) => (prev - 1 + heroData.length) % heroData.length);
      setTimeout(() => setIsTransitioning(false), 900);
    }
  }, [isTransitioning, heroData.length]);

  const handleDotClick = (index: number) => {
    if (!isTransitioning && index !== currentSlide && heroData.length > 0) {
      setIsTransitioning(true);
      setCurrentSlide(index);
      setTimeout(() => setIsTransitioning(false), 900);
    }
  };

  // Touch handlers for mobile swipe
  const onTouchStart = (e: React.TouchEvent) => {
    if (!isMobile) return;
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (!isMobile) return;
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd || !isMobile) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      handleNextSlide();
    } else if (isRightSwipe) {
      handlePrevSlide();
    }
  };

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  // Auto-slide effect - disabled on mobile
  useEffect(() => {
    if (!heroData || heroData.length === 0) return;

    // Clear any existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    // Only set interval if NOT on mobile
    if (!isMobile) {
      intervalRef.current = setInterval(() => {
        handleNextSlide();
      }, 3000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [handleNextSlide, heroData, isMobile]);

  // Reset touch on slide change
  useEffect(() => {
    setTouchStart(null);
    setTouchEnd(null);
  }, [currentSlide]);

  const currentData = heroData[currentSlide];

  return (
    <section
      id="heroCarousel"
      className="relative w-full lg:min-h-[90vh] xl:min-h-[90vh] 2xl:min-h-[80vh] overflow-hidden"
      ref={containerRef}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src={backgroundImage}
          alt="Hero background"
          fill
          className="object-cover object-center transition-all duration-1000"
          priority={true}
          quality={80}
          placeholder="blur"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/75 to-base-dark/90 transition-all duration-1000" />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Mobile Navigation Arrows - Only visible on mobile */}
      {isMobile && heroData.length > 1 && (
        <>
          <button
            onClick={handlePrevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full transition-all duration-300 md:hidden"
            aria-label="Previous slide"
          >
            <FiChevronLeft size={24} />
          </button>
          <button
            onClick={handleNextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full transition-all duration-300 md:hidden"
            aria-label="Next slide"
          >
            <FiChevronRight size={24} />
          </button>
        </>
      )}

      <Container>
        <div className="carousel-item-wrapper relative z-10 h-full flex items-center py-5 lg:py-0 mt-5">
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-16 items-center">
            {/* Left Content */}
            <div
              className={`text-white space-y-6 lg:space-y-8 transition-all duration-700 ease-out hero-animate-fadeInUp ${
                isTransitioning
                  ? "opacity-0 translate-y-4"
                  : "opacity-100 translate-y-0"
              }`}
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center transition-all duration-500 hover:scale-105">
                <Image
                  src={currentData.icon}
                  alt="App Icon"
                  width={130}
                  height={130}
                  className="p-1 object-contain transition-all duration-700"
                  priority
                />
              </div>

              {/* Title */}
              <div className="space-y-3 lg:space-y-4">
                <h1 className="text-2xl md:text-4xl lg:text-[52px] xl:text-[60px] font-bold leading-tight tracking-tight transition-all duration-700">
                  {currentData.title}
                </h1>
                <p className="text-sm lg:text-[22px] xl:text-[24px] font-normal text-white/95 max-w-xl leading-relaxed transition-all duration-700">
                  {currentData.subtitle}
                </p>
              </div>

              {/* Buttons */}
              <div className="flex  sm:flex-row gap-2 lg:gap-8 pt-2">
                <Link
                  href={currentData.appStoreLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-black hover:bg-gray-50 hover:text-gray-800 px-3 py-1.5 rounded-lg inline-flex gap-2 items-center justify-center overflow-hidden transition-all duration-300 w-full sm:w-auto"
                >
                  <IoLogoApple size={40} />
                  <div className="relative w-full sm:w-auto">
                    <p className="text-xs">Download on the</p>
                    <p className="text-sm md:text-lg font-medium">App Store</p>
                  </div>
                </Link>

                <Link
                  href={currentData.playStoreLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-black hover:bg-gray-50 hover:text-gray-800 px-3 py-1.5 rounded-lg inline-flex gap-2 items-center justify-center overflow-hidden transition-all duration-300 w-full sm:w-auto"
                >
                  <Image
                    src={googlePlayStore}
                    alt="Play store"
                    width={35}
                    height={35}
                  />
                  <div className="relative w-full sm:w-auto">
                    <p className="text-xs uppercase">Get It On</p>
                    <p className="text-sm md:text-lg font-medium">
                      Google Play
                    </p>
                  </div>
                </Link>
              </div>
            </div>

            {/* Right Content - Device Mockups */}
            <div
              className={`relative flex items-center justify-center pt-12 lg:justify-self-end transition-all duration-700 ease-out ${
                isTransitioning
                  ? "opacity-0 translate-x-4"
                  : "opacity-100 translate-x-0"
              }`}
            >
              <div className="relative w-full max-w-lg hero-animate-fadeInRight">
                <div className="relative z-20 transform transition-all duration-700 px-4 lg:px-0">
                  <Image
                    src={currentData.deviceImage}
                    alt="App Screenshot"
                    width={900}
                    height={650}
                    className="w-full h-auto lg:h-[520px] xl:[550px] 2xl:h-[580px] drop-shadow-2xl transition-all duration-700"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Desktop Carousel Indicators (dots only) */}
      {!isMobile && heroData.length > 1 && (
        <div className="controlsub absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {heroData.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentSlide
                  ? "w-4 lg:w-6 h-1 bg-white"
                  : "w-4 lg:w-6 h-1 bg-white/40 hover:bg-white/60"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default HeroSection;