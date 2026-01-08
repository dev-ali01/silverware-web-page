import React from 'react';
// import logo from "../assets/logo-2.png"

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 h-24 flex items-center px-8 md:px-16 bg-white/30 backdrop-blur-sm border-gray-200 border-b">
      <div className="max-w-7xl w-full mx-auto flex justify-between items-center">
        {/* Simple Wordmark Logo */}
        <span className="text-xl font-medium tracking-[0.5em] uppercase text-slate-900 cursor-default hover:scale-105">
          Tabco
        </span>
        {/* <img src={logo} alt="" className='w-32 h-10' /> */}

        {/* Minimal Contact Link */}
        <a 
          href="mailto:info@tabco.com" 
          className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-all duration-300"
        >
          Contact
        </a>
      </div>
    </nav>
  );
};

export default Navbar;