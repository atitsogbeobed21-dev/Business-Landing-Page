
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { id: 1, name: "Home", link: "#home" },
    { id: 2, name: "Services", link: "#services" },
    { id: 3, name: "About", link: "#about" },
    { id: 4, name: "Projects", link: "#projects" },
    { id: 5, name: "Contact", link: "#contact" },
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="w-full bg-white shadow-sm sticky top-0 z-50">

      <div className="max-w-[80rem] mx-auto px-[1rem] md:px-[2rem] py-[1rem] flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="text-[1.5rem] font-bold text-green-900">
          Buildora
        </a>

        {/* Desktop navigation */}
        <ul className="hidden md:flex items-center gap-[2rem]">
          {navLinks.map((item) => (
            <li key={item.id}>
              <a
                href={item.link}
                className="text-gray-700 hover:text-green-700 transition-colors"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden md:block bg-green-900 text-white px-[1.5rem] py-[0.75rem] rounded-[0.5rem] hover:bg-green-800"
        >
          Get Started
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="md:hidden text-green-900 p-[0.5rem]"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

      {/* Mobile navigation */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden px-[1.5rem] pb-[1.5rem] bg-white border-t border-gray-100"
        >
          <ul className="flex flex-col gap-[1.25rem] py-[1.5rem]">
            {navLinks.map((item) => (
              <li key={item.id}>
                <a
                  href={item.link}
                  onClick={closeMenu}
                  className="block text-gray-700 hover:text-green-700"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            onClick={closeMenu}
            className="block text-center bg-green-900 text-white px-[1.5rem] py-[0.75rem] rounded-[0.5rem]"
          >
            Get Started
          </a>
        </div>
      )}

    </nav>
  );
};

export default Navbar;
