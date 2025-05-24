import Footer from "@/shared/footer/Footer";
import Navbar from "@/shared/navbar/Navbar";
import { useState } from "react";
import { Outlet } from "react-router-dom";

const Layout = () => {
    const [scrolled, setScrolled] = useState(false);

  const [activeLink, setActiveLink] = useState("/#home");

  return (
    <>
      <Navbar activeLink={activeLink} setActiveLink={setActiveLink} scrolled={scrolled} setScrolled={setScrolled}  />
      <Outlet />
      <Footer activeLink={activeLink} setActiveLink={setActiveLink} scrolled ={scrolled} setScrolled={setScrolled} />
    </>
  );
};

export default Layout;
