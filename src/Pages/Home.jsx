import React from 'react';
import { silverTheme } from '../theme/colors';
import Navbar from '../components/Navbar';

const Home = () => {
  return (
    <div className={`min-h-screen ${silverTheme.pageBg} selection:bg-slate-200 selection:text-slate-900 flex flex-col`}>
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="max-w-4xl w-full text-center">
          
          {/* Big Coming Soon Text */}
          <h1 className="text-[14vw] md:text-[10rem] font-light tracking-tighter text-slate-900 leading-none mb-12 animate-in fade-in zoom-in-95 duration-1000">
            Coming <br />
            <span className="font-semibold italic text-slate-300">Soon</span>
          </h1>

          {/* Description Text */}
          <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-300">
            <p className="text-lg md:text-xl text-slate-500 font-light leading-relaxed">
              We are refining the ultimate platform for silverware excellence. 
              From artisan inventory management to a breathtaking buyer's catalog, 
              something <span className="text-slate-900 font-medium">brilliant</span> is taking shape.
            </p>
          </div>
        </div>
      </main>

      {/* Very Simple Footer */}
      <footer className="p-12 flex justify-center animate-in fade-in duration-1000 delay-500">
        <div className="flex flex-col items-center gap-4">
          <span className="text-[9px] font-bold uppercase tracking-[0.6em] text-slate-300">
            Tabco Fine Silverware • 2026
          </span>
          <div className="w-px h-12 bg-slate-200" />
        </div>
      </footer>
    </div>
  );
};

export default Home;