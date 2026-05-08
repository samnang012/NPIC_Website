"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    video: "/video/welcome.mp4",
    title: "Opening Ceremony",
    subtitle: "Technical Training Of Trainer On Electric Vehicle Technology",
  },
  {
    video: "/video/25380-350507864.mp4",
    title: "International Training",
    subtitle: "Building Skills For Future Electric Vehicle Technologies",
  },
  {
    video: "/video/228908_medium.mp4",
    title: "Innovation Program",
    subtitle: "Supporting Modern Technical Education In Cambodia",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Videos */}
      {slides.map((slide, index) => (
        <video
          key={index}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            current === index ? "opacity-100" : "opacity-0"
          }`}
          src={slide.video}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50 z-0"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-6">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute text-center text-white transition-all duration-1000 ${
              current === index
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <h1 className="mb-6 text-4xl font-bold md:text-6xl lg:text-7xl">
              {slide.title}
            </h1>

            <p className="mx-auto max-w-3xl text-lg md:text-2xl text-gray-200">
              {slide.subtitle}
            </p>

            <button className="mt-8 rounded-full bg-red-600 px-8 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-red-700">
              Learn More
            </button>
          </div>
        ))}
      </div>

      {/* Left Button */}
      <button
        onClick={prevSlide}
        className="absolute left-5 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 px-4 py-2 text-3xl text-white backdrop-blur-md transition hover:bg-white/30"
      >
        ‹
      </button>

      {/* Right Button */}
      <button
        onClick={nextSlide}
        className="absolute right-5 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 px-4 py-2 text-3xl text-white backdrop-blur-md transition hover:bg-white/30"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-3 rounded-full transition-all duration-300 ${
              current === index ? "w-8 bg-red-500" : "w-3 bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
