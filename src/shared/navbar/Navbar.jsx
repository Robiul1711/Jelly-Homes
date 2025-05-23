import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/Images/logo.png";
import { FiMenu, FiX } from "react-icons/fi";
import { HashLink } from "react-router-hash-link";
import ButtonCustom from "@/components/Common/ButtonCustom";
import Modal from "@/components/Common/Modal";

const Navbar = () => {
  const navLinks = [
    { name: "Home", href: "/#home" },
    { name: "Work", href: "/#work" },
    { name: "About", href: "/#about" },
    { name: "Service", href: "/#service" },
    { name: "Contact Us", href: "/#contact" },
  ];

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("/#home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.1 + i * 0.1,
        duration: 0.3,
        ease: "easeOut",
      },
    }),
    hover: { scale: 1.05, originX: 0 },
  };

  const mobileMenuVariants = {
    hidden: { x: "-100%" },
    visible: {
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
    exit: {
      x: "-100%",
      transition: {
        ease: "easeInOut",
        duration: 0.3,
      },
    },
  };

  const mobileLinkVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: (i) => ({
      x: 0,
      opacity: 1,
      transition: {
        delay: 0.1 + i * 0.1,
        duration: 0.3,
      },
    }),
  };

  return (
    <>
      <motion.nav
        initial="hidden"
        animate="visible"
        variants={navVariants}
        className={`fixed top-0 left-0 section-padding-x right-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-md py-2"
            : "bg-transparent py-1 sm:py-0"
        }`}
      >
        <div
          className={`mx-auto flex justify-between items-center transition-all duration-300 ${
            scrolled ? "py-0" : "pt-2"
          }`}
        >
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <HashLink
              to={"#home"}
              scroll={(el) =>
                el.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              onClick={() => {
                setActiveLink("/#home");
                closeMobileMenu();
              }}
            >
              <img
                src={logo}
                alt="Logo"
                className="h-12 md:h-[100px] xl:h-[110px] "
              />
            </HashLink>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex">
            <ul
              className={`flex space-x-12 py-3.5 px-4 ${
                scrolled ? "text-black" : "text-white"
              }`}
            >
              {navLinks.map((link, index) => (
                <motion.li
                  key={index}
                  custom={index}
                  initial="hidden"
                  animate="visible"
                  whileHover="hover"
                  variants={linkVariants}
                  className="relative text-sm xlg:text-xl cursor-pointer font-semibold group duration-300"
                >
                  <HashLink
                    to={link.href}
                    scroll={(el) =>
                      el.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      })
                    }
                    onClick={() => {
                      setActiveLink(link.href);
                      closeMobileMenu();
                    }}
                    className={`relative font-sans ${
                      activeLink === link.href
                        ? "text-primary font-bold"
                        : scrolled
                        ? "text-black"
                        : "text-white"
                    }`}
                  >
                    {link.name}
                    {/* Active underline */}
                    {activeLink === link.href && (
                      <motion.span
                        layoutId="underline"
                        className="absolute left-0 bottom-0 w-full h-0.5 bg-primary"
                      />
                    )}
                    {/* Hover underline */}
                    {activeLink !== link.href && (
                      <motion.span
                        className="absolute left-0 bottom-0 w-0 h-0.5 bg-primary"
                        whileHover={{ width: "100%" }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </HashLink>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* CTA + Mobile Menu Button */}
          <div className="md:flex items-center gap-2 xlg:gap-4">
            <div className="hidden md:flex items-center gap-2 xlg:gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Modal />
              </motion.div>
            </div>

            <motion.button
              className="lg:hidden text-gray-700 focus:outline-none"
              onClick={toggleMobileMenu}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {mobileMenuOpen ? (
                <FiX className="w-6 h-6 sm:size-8" />
              ) : (
                <FiMenu className={`w-6 h-6 sm:size-8 ${scrolled ? "text-black" : "text-white"}`} />
              )}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={mobileMenuVariants}
            className={`fixed top-0 left-0 w-full h-screen bg-white z-40 pt-20 px-4 overflow-y-auto lg:hidden`}
          >
            <ul className="flex flex-col space-y-2 mt-3 mb-3">
              {navLinks.map((link, index) => (
                <motion.li
                  key={index}
                  custom={index}
                  initial="hidden"
                  animate="visible"
                  variants={mobileLinkVariants}
                  className={`text-lg font-semibold transition-colors duration-300 ${
                    activeLink === link.href ? "text-primary" : "text-black"
                  }`}
                >
                  <HashLink
                    to={link.href}
                    scroll={(el) =>
                      el.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      })
                    }
                    className="block py-2"
                    onClick={() => {
                      setActiveLink(link.href);
                      closeMobileMenu();
                    }}
                  >
                    {link.name}
                  </HashLink>
                </motion.li>
              ))}
            </ul>
<Modal />
            {/* <ButtonCustom className="w-full mt-6">Get a Quote</ButtonCustom> */}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
