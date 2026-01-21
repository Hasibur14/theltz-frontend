"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Container from "../Container/Container";

interface TestimonialType {
  id: number;
  userName: string;
  title: string;
  description: string;
  role?: string;
  image: string;
}

const testimonials: TestimonialType[] = [
  {
    id: 1,
    userName: "Timetraveler_1",
    image: "https://i.postimg.cc/MTjtWstH/review-image-5da6be513efd7.jpg",
    title: "Cleaner – The best and with a unique function!",
    description:
      "Hi, I think that GIF is a great thing and I think that more people should have this app backside it is amazing maybe people look at it one time and say” ew that is nasty looking and you have not even tried it so if you have the chance to try it and see if you like me you like it good if you don’t well at least you tried and we thank you for that",
  },

  {
    id: 2,
    userName: "JohnDoe_42",
    image: "https://i.postimg.cc/MTjtWstH/review-image-5da6be513efd7.jpg",
    title: "Absolutely Amazing!",
    description:
      "Dramatically strategize impactful functionalities before long-term high-impact solutions. Professionally exploit interdependent results after backend products. Intrinsicly communicate.",
  },
  {
    id: 3,
    userName: "Sarah Miller",
    image: "https://i.postimg.cc/MTjtWstH/review-image-5da6be513efd7.jpg",
    title: "Space Saver Pro",
    description:
      "As a photographer, I was skeptical — but this app delivers. Photos keep quality while saving space.Interactively recaptiualize clicks-and-mortar solutions and viral markets. Credibly repurpose unique schemas vis-a-vis virtual e-business. Monotonectally harness premium e-business vis-a-vis covalent e-commerce. Efficiently.",
  },
];

const AUTO_PLAY_DELAY = 5000;

const Testimonial = () => {
  const [index, setIndex] = useState(0);

  const active = testimonials[index];

  // Auto play
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, AUTO_PLAY_DELAY);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="relative w-full bg-fixed bg-center bg-cover"
      style={{
        backgroundImage:
          "url(https://i.postimg.cc/9fLHGkY4/vietnam-9913878-1280.png)",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/90  to-second-dark/85" />
      <div className="relative z-10 py-14">
        <Container>
          {/* Header */}
          <div className="text-center mb-20">
            <h4
              className="text-lg font-medium text-stone-100 mb-2"
              data-aos="fade-down"
            >
              Testimonials
            </h4>
            <h2
              className="text-4xl md:text-6xl font-bold text-white"
              data-aos="zoom-in"
            >
              App Reviews
            </h2>
          </div>

          {/* Fixed Card */}
          <div
            className="relative max-w-5xl mx-auto bg-white/95 backdrop-blur-md py-10 px-6 text-center overflow-hidden"
            data-aos="fade-up"
            data-aos-anchor-placement="bottom-bottom"
          >
            {/* Avatar */}
            <div className="flex justify-center mb-6">
              <Image
                src={active.image}
                alt={active.userName}
                width={3}
                height={20}
                className="w-24 h-24 rounded-full object-cover border-4 border-blue-500"
              />
            </div>

            {/* Animated Content */}
            <div key={active.id} className="animate-slide space-y-1">
              <h4 className=" text-2xl  font-semibold text-gray-800">
                {active.userName}
              </h4>
              <h3 className="text-xl font-medium text-gray-700 mb-6">
                {active.title}
              </h3>

              <p className="text-gray-700 text-md leading-relaxed">
                {active.description}
              </p>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-3 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`rounded-full transition-all ${
                    index === i
                      ? "w-2 h-2 bg-primary border border-primary p-1 rounded-full"
                      : "w-2 h-2 border border-primary p-1 rounded-full"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* Right → Left Animation */}
      <style jsx>{`
        .animate-slide {
          animation: slideIn 0.45s ease-out both;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(24px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
};

export default Testimonial;
