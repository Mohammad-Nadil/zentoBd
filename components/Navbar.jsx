import React from "react";
import logo from "../public/favicon.png";
import Image from "next/image";
import ThemeToggle from "./ThemeToggle";
import Container from "./Container";

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-9999  backdrop-blur-md border-b border-white/10 ">
      <Container className={`flex items-center justify-between py-3 md:py-5`}>
        <div className="flex items-center gap-2 sm:gap-3">
          <Image src={logo} alt="ZentoBD Logo" className="w-7 aspect-square" />
          <h1 className="font-black text-charcoal dark:text-white sm:text-2xl  leading-tight tracking-tighter uppercase ">
            Zento<span className="text-primary">BD</span>
          </h1>
        </div>
        <ThemeToggle />
      </Container>
    </nav>
  );
};

export default Navbar;
