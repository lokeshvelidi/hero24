import React from "react";
import bg from "../assets/ChatGPT Image Nov 4, 2025, 02_43_24 PM.png"

const VisionSection = () => {

  
  return (
    <section 
  className="w-full py-24 text-white flex items-center justify-center bg-cover bg-center bg-no-repeat relative"
  style={{ backgroundImage: `url(${bg})` }}
>
  {/* dim overlay to make text readable */}
  <div className="absolute inset-0 bg-gradient-to-br from-purple-900/70 via-pink-600/60 to-orange-400/70"></div>

  <div className="relative max-w-6xl mx-auto px-6 text-center z-10">
    
    {/* Wafer circle top right */}
    <div className="absolute top-10 right-10 w-80 h-80 rounded-full opacity-40 bg-gradient-to-br from-yellow-400 to-pink-500 border border-white/20 backdrop-blur-sm"></div>

    <h1 className="text-4xl md:text-6xl font-extrabold leading-snug max-w-3xl mx-auto">
      We envision a world where every mind has access to the tools and knowledge needed to
      advance semiconductors and transform technology.
    </h1>

  </div>
</section>

  );
};

export default VisionSection;
