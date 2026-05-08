"use client";

import { useMemo, useState } from "react";

const facilities = [
  {
    image: "/img/dormitory.jpg",
    title: "Dormitory",
    desc: "Students from provinces can stay in our campus dormitory. The rooms are spacious enough for students to live together, and there is also a kitchen for students who want to cook their own food.",
  },
  {
    image: "/img/Cafeteria.jpg",
    title: "Cafeteria",
    desc: "Students can enjoy breakfast, lunch, and dinner at the campus cafeteria. The food is delicious, hygienic, and available at an affordable price.",
  },
  {
    image: "/img/School-Bus.jpg",
    title: "School Bus",
    desc: "Students can come to school by our buses. The buses leave every morning from National Pediatric Hospital at 7:00 AM and return around 5:00 PM. It costs only 1,500 Riels for a round trip.",
  },
  {
    image: "/img/Library.jpg",
    title: "Library",
    desc: "Our library is full of resources for students to explore different kinds of books. Wi-Fi is also available so students can do research.",
  },
  {
    image: "/img/Services.jpg",
    title: "NPIC Services",
    desc: "We also have a Service Center for students who need computer repair services at an affordable price.",
  },
];

export default function FacilitySection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const visibleFacilities = useMemo(() => {
    const loopFacilities = [...facilities, ...facilities];
    return loopFacilities.slice(currentIndex, currentIndex + 4);
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? facilities.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % facilities.length);
  };

  return (
    <section className="relative w-full overflow-hidden bg-white py-20">
      <style>
        {`
          @keyframes facilityFadeUp {
            from {
              opacity: 0;
              transform: translateY(28px) scale(0.96);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          .facility-card {
            animation: facilityFadeUp 0.5s ease-out both;
            will-change: transform, opacity;
          }

          .facility-card img {
            transition: transform 0.3s ease-out;
            will-change: transform;
          }

          .facility-card:hover img {
            transform: scale(1.08);
          }

          .facility-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
          }
        `}
      </style>

      <div className="mx-auto max-w-6xl px-6">
        {/* Title */}
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-bold text-[#233a5e] md:text-4xl">
            សេវាកម្មសម្រាប់និស្សិត
          </h2>

          <div className="mx-auto mt-5 h-1 w-48 rounded-full bg-[#f5bd4f]" />
        </div>

        {/* Left Arrow */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous facility"
          className="absolute left-3 top-1/2 z-10 hidden h-20 w-10 -translate-y-1/2 items-center justify-center rounded-r-full bg-[#f8b735] text-4xl text-white shadow-lg transition-all duration-300 hover:w-12 hover:bg-[#e7a426] hover:shadow-xl md:flex"
        >
          ‹
        </button>

        {/* Right Arrow */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next facility"
          className="absolute right-3 top-1/2 z-10 hidden h-20 w-10 -translate-y-1/2 items-center justify-center rounded-l-full bg-[#f8b735] text-4xl text-white shadow-lg transition-all duration-300 hover:w-12 hover:bg-[#e7a426] hover:shadow-xl md:flex"
        >
          ›
        </button>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
          {visibleFacilities.map((item, index) => (
            <div
              key={`${currentIndex}-${item.title}-${index}`}
              className="facility-card group flex flex-col items-center rounded-3xl px-5 py-8 transition-all duration-300"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <div className="overflow-hidden rounded-full border-4 border-white shadow-lg ring-4 ring-[#f5bd4f]/30 transition-all duration-300 group-hover:ring-[#f5bd4f]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-44 w-44 rounded-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-[#233a5e] transition-colors duration-300 group-hover:text-[#f8b735]">
                {item.title}
              </h3>

              <p className="mt-6 max-w-60 text-[16px] leading-7 text-[#8a94a3]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile Arrows */}
        <div className="mt-10 flex items-center justify-center gap-4 md:hidden">
          <button
            type="button"
            onClick={handlePrev}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f8b735] text-3xl text-white shadow-md transition hover:bg-[#e7a426]"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f8b735] text-3xl text-white shadow-md transition hover:bg-[#e7a426]"
          >
            ›
          </button>
        </div>
      </div>

      {/* Bottom blue line */}
      <div className="absolute bottom-0 left-0 h-1 w-full bg-[#233a5e]" />
    </section>
  );
}
