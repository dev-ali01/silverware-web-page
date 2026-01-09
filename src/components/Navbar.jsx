import React from "react";
import logo from "../assets/logo.png";
import { Mail, Phone, Instagram } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 pt-8 pb-4 px-6 md:px-16 bg-[#1A1817]/80 backdrop-blur-sm">
      <div className="relative max-w-7xl mx-auto flex items-center justify-center md:justify-between">
        {/* Logo & Est. Column */}
        <div className="flex flex-col items-center">
          <img
            src={logo}
            alt="Tabco Logo"
            className="w-24 md:w-32 h-auto object-contain"
          />
          <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-[0.4em] text-[#7D6B4F] leading-none ml-1">
            Established 1990
          </span>
        </div>

        {/* Desktop Socials (Hidden on Mobile) */}
        <div className="hidden md:flex items-center gap-6">
          <SocialIcons size={20} stroke={1.5} />
        </div>
      </div>
    </nav>
  );
};

// Sub-component to avoid code repetition
export const SocialIcons = ({ size, stroke }) => (
  <>
    {/* <a
      href="tel:sales@tabco-lb.com"
      className="text-[#7D6B4F] hover:text-[#C5A059] transition-all duration-300"
    >
      <Phone size={size} strokeWidth={stroke} />
    </a> */}
    <a
      href="mailto:sales@tabco-lb.com"
      className="text-[#7D6B4F] hover:text-[#C5A059] transition-all duration-300"
    >
      <Mail size={size} strokeWidth={stroke} />
    </a>
    <a
      href="https://www.instagram.com/tabco_silverware/"
      target="_blank"
      rel="noreferrer"
      className="text-[#7D6B4F] hover:text-[#C5A059] transition-all duration-300"
    >
      <Instagram size={size} strokeWidth={stroke} />
    </a>
  </>
);

export default Navbar;
