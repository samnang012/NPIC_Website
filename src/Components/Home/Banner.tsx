import { CiUser } from "react-icons/ci";
import {
  FaHome,
  FaInfoCircle,
  FaBook,
  FaRegFileAlt,
  FaBell,
  FaSearch,
  FaPhoneAlt,
} from "react-icons/fa";

export default function Banner() {
  return (
    <header className="w-full bg-white">
      {/* Top Bar */}
      <section className="bg-[#1f3f6d] text-white">
        <div className="mx-auto flex h-12 max-w-405 items-center justify-between px-6 text-sm font-bold lg:px-20">
          <div className="flex items-center gap-5">
            <span>f</span>
            <span>𝕏</span>
            <span>▶</span>
            <span>◎</span>
          </div>

          <div className="hidden items-center gap-7 lg:flex">
            <a href="#" className="flex items-center gap-2 whitespace-nowrap">
              <CiUser />
              My Account
            </a>

            <a href="#" className="flex items-center gap-2 whitespace-nowrap">
              <span>✉</span> Email
            </a>

            <a href="#" className="flex items-center gap-2 whitespace-nowrap">
              <span>🔗</span> Research and Technology Development Center
            </a>

            <a href="#" className="flex items-center gap-2 whitespace-nowrap">
              <span>📚</span> Library
            </a>

            <a href="#" className="flex items-center gap-2 whitespace-nowrap">
              <img src="/img/cambodia.png" className="h-4 w-6" alt="Khmer" />
              ភាសាខ្មែរ
            </a>

            <a href="#" className="flex items-center gap-2 whitespace-nowrap">
              <img
                src="/img/united-kingdom.png"
                className="h-4 w-6"
                alt="English"
              />
              English
            </a>
          </div>
        </div>
      </section>

      {/* Logo Section */}
      <section className="bg-white py-8">
        <div className="mx-auto flex items-center justify-between max-w-7xl px-6 lg:px-16">
          {/* Logo */}
          <img
            src="/img/Untitled-1-2.png"
            alt="NPIC Logo"
            className="h-16 w-auto object-contain"
          />

          {/* Button */}
          <button className="rounded-md bg-[#f9ad2f] px-6 py-4 text-xl font-bold text-white transition-transform transform hover:bg-[#e79c20] hover:scale-105">
            ស្វែងរកព័ត៌មានសិក្សា
          </button>
        </div>
      </section>

      {/* Menu */}
      <nav className="flex items-center justify-center gap-4 border-b bg-white px-6 py-4 text-gray-500 font-semibold">
        <button className="group flex h-8 min-w-40 items-center justify-center gap-2 hover:text-blue-900 transition-all duration-300 hover:-translate-y-1 hover:scale-110 border-l">
          <FaHome />
          <span>HOME</span>
          <span className="absolute -bottom-3 left-0 h-0.5 bg-[#f9ad2f] w-0 group-hover:w-full transition-all duration-300" />
        </button>

        <button className="group flex h-8 min-w-40 items-center justify-center gap-2 hover:text-blue-900 transition-all duration-300 hover:-translate-y-1 hover:scale-110 border-l">
          <FaInfoCircle />
          <span>ABOUT NPIC</span>
          <span className="absolute -bottom-3 left-0 h-0.5 bg-[#f9ad2f] w-0 group-hover:w-full transition-all duration-300" />
        </button>

        <button className="group flex h-8 min-w-40 items-center justify-center gap-2 hover:text-blue-900 transition-all duration-300 hover:-translate-y-1 hover:scale-110 border-l">
          <FaBook />
          <span>ACADEMICS</span>
          <span className="absolute -bottom-3 left-0 h-0.5 bg-[#f9ad2f] w-0 group-hover:w-full transition-all duration-300" />
        </button>

        <button className="group flex h-8 min-w-40 items-center justify-center gap-2 hover:text-blue-900 transition-all duration-300 hover:-translate-y-1 hover:scale-110 border-l">
          <FaRegFileAlt />
          <span>PUBLICATION</span>
          <span className="absolute -bottom-3 left-0 h-0.5 bg-[#f9ad2f] w-0 group-hover:w-full transition-all duration-300" />
        </button>

        <button className="group flex h-8 min-w-40 items-center justify-center gap-2 hover:text-blue-900 transition-all duration-300 hover:-translate-y-1 hover:scale-110 border-l">
          <FaBell />
          <span>NEWS & EVENTS</span>
          <span className="absolute -bottom-3 left-0 h-0.5 bg-[#f9ad2f] w-0 group-hover:w-full transition-all duration-300" />
        </button>

        <button className="group flex h-8 min-w-40 items-center justify-center gap-2 hover:text-blue-900 transition-all duration-300 hover:-translate-y-1 hover:scale-110 border-l">
          <FaPhoneAlt />
          <span>CONTACT</span>
          <span className="absolute -bottom-3 left-0 h-0.5 bg-[#f9ad2f] w-0 group-hover:w-full transition-all duration-300" />
        </button>

        {/* Search Button */}
        <button className="group flex h-8 min-w-40 items-center justify-center gap-2 hover:text-blue-900 transition-all duration-300 hover:-translate-y-1 hover:scale-110 border-l">
          <FaSearch />
          <span>SEARCH</span>
          <span className="absolute -bottom-3 left-0 h-0.5 bg-[#f9ad2f] w-0 group-hover:w-full transition-all duration-300" />
        </button>
      </nav>
    </header>
  );
}
