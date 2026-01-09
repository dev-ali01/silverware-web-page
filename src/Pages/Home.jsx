import React from "react";
import Navbar, { SocialIcons } from "../components/Navbar";

const ComingSoon = () => {
  return (
    <div className="min-h-screen w-full bg-[#1A1817] flex flex-col font-sans selection:bg-[#C5A059] selection:text-[#1A1817] overflow-x-hidden">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-6 pt-20 relative w-full">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-[500px] md:h-[500px] bg-[#C5A059]/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="w-full max-w-4xl text-center z-10 flex flex-col items-center">
          <div className="mb-8 md:mb-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <p className="text-[#7D6B4F] italic font-light text-base md:text-2xl tracking-tight leading-relaxed max-w-[300px] md:max-w-none mx-auto">
              "Since the 1990s, our work has lived where standards are high and
              discretion matters."
            </p>
          </div>

          <div className="mb-12 md:mb-16 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-300">
            <p className="text-[#C5A059] text-[10px] md:text-base font-bold uppercase tracking-[0.4em] opacity-80 border-y border-[#C5A059]/10 py-4 px-8 inline-block">
              We’re bringing that world online.
            </p>
          </div>

          <div className="animate-in fade-in zoom-in-95 duration-1000 delay-500 w-full px-4">
            <h1 className="text-[16vw] md:text-[11rem] font-light tracking-tighter leading-[0.8] text-[#C5A059]">
              Coming <br />
              <span className="font-semibold italic opacity-20">soon.</span>
            </h1>
          </div>
        </div>
      </main>

      {/* MOBILE SOCIAL BAR (Visible only on mobile) */}
      <div className="flex md:hidden items-center justify-center gap-12 pb-8 animate-in fade-in duration-1000 delay-700">
        <SocialIcons size={28} stroke={1} />
      </div>

      <footer className="pb-12 pt-4 flex flex-col items-center animate-in fade-in duration-1000 delay-1000 w-full">
        <div className="hidden md:block w-px h-12 bg-gradient-to-b from-[#C5A059]/30 to-transparent mb-4" />
        <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-[0.8em] text-[#7D6B4F]">
          Tabco Silverware
        </span>
      </footer>
    </div>
  );
};

export default ComingSoon;
