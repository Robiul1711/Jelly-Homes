import React, { useEffect, useState } from "react";
import logo from "@/assets/Images/logo.png";
// import Button from "@/components/common/Button";
import { FiMenu, FiX } from "react-icons/fi";
import { HashLink } from "react-router-hash-link";
import ButtonCustom from "@/components/Common/ButtonCustom";

const Navbar = () => {
  // Navigation links array
  const navLinks = [
    { name: "Home", href: "/#home" },
    { name: "Work", href: "/#work" },
    { name: "About", href: "/#about" },
    { name: "Service", href: "/#service" },
    { name: "Contact Us", href: "/#contact" },

  ];

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Toggle body scroll based on mobile menu state
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    // Cleanup function
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 section-padding-x right-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-md py-4 "
            : "bg-transparent  py-4 xs:py-5 sm:py-6"
        }`}
      >
        <div
          className={`mx-auto flex justify-between items-center transition-all duration-300 ${
            scrolled ? "py-0 " : "pt-6"
          }`}
        >
          {/* Logo */}
          <HashLink
            to={"#home"}
            scroll={(el) =>
              el.scrollIntoView({ behavior: "smooth", block: "start" })
            }
            onClick={closeMobileMenu}
          >
            <img
              src={logo}
              alt="Logo"
              className="h-8 sm:h-10 md:h-12 lg:h-14"
            />
          </HashLink>

          {/* Navigation Links - Hidden on small screens, shown on larger ones */}
          <div className="hidden lg:flex">
            <ul className={`flex space-x-16 py-3.5 px-4 ${scrolled ? "text-black" : "text-white"}`}>
              {navLinks.map((link, index) => (
                <li
                  key={index}
                  className="relative hover:text-primary text-sm xlg:text-xl cursor-pointer font-semibold group duration-300"
                >
                  <HashLink
                    to={link.href}
                    scroll={(el) =>
                      el.scrollIntoView({ behavior: "smooth", block: "start" })
                    }
                    className="font-sans"
                  >
                    <a href={link.href}>{link.name}</a>
                    <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                  </HashLink>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Buttons */}
          <div className="md:flex items-center gap-2 xlg:gap-4">
            <div className="hidden md:flex items-center gap-2 xlg:gap-4">
              <ButtonCustom className="hidden md:inline-block">Get a Quote</ButtonCustom>
             
            </div>
            {/* Mobile menu button - shown on small screens */}
            <button
              className="lg:hidden text-gray-700 focus:outline-none"
              onClick={toggleMobileMenu}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? (
                <FiX className="w-6 h-6 sm:size-8" />
              ) : (
                <FiMenu className="w-6 h-6 sm:size-8" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-white z-40 pt-20 px-4 transform transition-all duration-300 ease-in-out overflow-y-auto ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        } lg:hidden`}
      >
        <ul className="flex flex-col space-y-2 mt-3">
          {navLinks.map((link, index) => (
            <li
              key={index}
              className="text-lg font-semibold hover:text-primary transition-colors duration-300"
            >
              <HashLink
                to={link.href}
                scroll={(el) =>
                  el.scrollIntoView({ behavior: "smooth", block: "start" })
                }
                className="block py-2"
                onClick={closeMobileMenu}
              >
                {link.name}
              </HashLink>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex items-center gap-2">
          <ButtonCustom className="w-full">Get a Quote</ButtonCustom>
          
        </div>
      </div>
    </>
  );
};

export default Navbar;
