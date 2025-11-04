import { useEffect } from "react";
import { gsap } from "gsap";
import lok from "../assets/img1.jpg"

export default function HeroSection() {
  useEffect(() => {
    const images = gsap.utils.toArray(".hero-section-img");
    if (images.length > 0) {
      const imageWidth = images[0].offsetWidth + 20; // image width + gap

      // Set initial positions for a seamless loop
      gsap.set(images, {
        x: (i) => i * imageWidth,
        // Remove rotation for a clean horizontal slide
        rotation: 0,
      });

      // Animate images to the left
      gsap.to(images, {
        x: `-=${images.length * imageWidth}`,
        duration: 20, // Adjust duration to control speed
        ease: "none",
        repeat: -1, // Infinite loop
        modifiers: {
          x: (x) => `${gsap.utils.wrap(-imageWidth, (images.length - 1) * imageWidth, parseInt(x))}px`,
        },
      });
    }
  }, []);

  return (
    <div className="w-full overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="hero-section relative h-screen w-full flex items-center justify-center overflow-hidden bg-white text-black">
        <div className="hero-content-wrapper relative w-full h-full flex items-center">
          {/* Background Text */}
          <div className="hero-text-behind absolute text-[8rem] font-extrabold text-black/10 leading-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none select-none whitespace-nowrap">
            SEMI CONDUCTORS
          </div>
          {/* Images (layered + angled) */}
          <img
            src="https://i.pinimg.com/736x/5b/7f/40/5b7f4004e60d5e984b7cd9a93d430d37.jpg"
            alt="Microchip Design"
            className="hero-section-img absolute w-[600px] h-[400px] object-cover rounded-xl shadow-lg"
          />
          <img
            src="https://i.pinimg.com/1200x/04/56/68/04566800964a3e8d5d2a505beaf23f1b.jpg"
            alt="Semiconductor Circuit"
            className="hero-section-img absolute w-[600px] h-[400px] object-cover rounded-xl shadow-lg"
          />
          <img
            src="https://i.pinimg.com/1200x/c7/be/2d/c7be2daab39f92b2a5d983ecc80ee926.jpg"
            alt="Nano Architecture"
            className="hero-section-img absolute w-[600px] h-[400px] object-cover rounded-xl shadow-lg"
          />
          <img
            src="https://i.pinimg.com/1200x/af/fa/d6/affad6dc67482486eea43d22be63fa21.jpg"
            alt="AI Accelerator"
            className="hero-section-img absolute w-[600px] h-[400px] object-cover rounded-xl shadow-lg"
          />
        </div>
      </section>

      {/* Extra Section for Scroll */}
    </div>
  );
}