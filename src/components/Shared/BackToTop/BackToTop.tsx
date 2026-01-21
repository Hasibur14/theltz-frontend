"use client";

import { useEffect, useState } from "react";
import { TbArrowBadgeUpFilled } from "react-icons/tb";

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      className={`
        fixed bottom-16 right-8 z-[9999]
        w-8 h-8 flex items-center justify-center
        bg-orange-700 hover:bg-indigo-500 text-white rounded
        shadow-lg transition-all duration-700 cursor-pointer
        ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
    >
      <TbArrowBadgeUpFilled className="text-xl" />
    </button>
  );
};

export default BackToTop;
