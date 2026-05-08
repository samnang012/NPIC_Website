export default function Footersection() {
  return (
    <footer className="bg-[#233a5e] text-white py-8">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo Section */}
          <div className="flex flex-col items-start">
            <img
              src="/img/image.png" // Replace with your logo image path
              alt="Logo"
              className="h-20 w-auto"
            />
            <p className="mt-4 text-sm text-[#8a94a3]">
              Providing quality services to students for a better future.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col space-y-2">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <a href="/" className="text-sm text-[#f5bd4f] hover:text-[#e7a426]">
              Home
            </a>
            <a
              href="/about"
              className="text-sm text-[#f5bd4f] hover:text-[#e7a426]"
            >
              About
            </a>
            <a
              href="/services"
              className="text-sm text-[#f5bd4f] hover:text-[#e7a426]"
            >
              Services
            </a>
            <a
              href="/contact"
              className="text-sm text-[#f5bd4f] hover:text-[#e7a426]"
            >
              Contact
            </a>
          </div>

          {/* Social Media */}
          <div className="flex flex-col space-y-2">
            <h3 className="text-lg font-semibold">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-[#f5bd4f] hover:text-[#e7a426]">
                <i className="fab fa-facebook-f"></i>{" "}
                {/* Use icons as needed */}
              </a>
              <a href="#" className="text-[#f5bd4f] hover:text-[#e7a426]">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-[#f5bd4f] hover:text-[#e7a426]">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-[#f5bd4f] hover:text-[#e7a426]">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="flex flex-col space-y-2">
            <h3 className="text-lg font-semibold">Newsletter</h3>
            <p className="text-sm text-[#8a94a3]">
              Subscribe to our newsletter for the latest updates.
            </p>
            <form className="flex space-x-2">
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-2 text-sm rounded-lg w-3/4"
              />
              <button
                type="submit"
                className="px-4 py-2 text-sm bg-[#f8b735] text-white rounded-lg hover:bg-[#e7a426]"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 border-t border-[#8a94a3] pt-4 text-center">
          <p className="text-sm text-[#8a94a3]">
            © 2026 Your Company. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
