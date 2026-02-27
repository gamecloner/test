import { motion } from "framer-motion";
import { Play, Info } from "lucide-react";
// @ts-ignore - Vite asset import
import heroVideo from "@assets/Hailuo_Video_A_cinematic,_noir-style_night__479135820249473030_1772123284850.mp4";

export function Hero() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black film-grain">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="object-cover w-full h-full opacity-70 scale-105"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        
        {/* Overlays for depth and text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/20" />
        <div className="absolute inset-0 vignette-heavy" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-end pb-32 md:pb-48">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-4 mb-4 opacity-80">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-white border border-white/30 px-3 py-1 rounded-sm">
              Original Feature
            </span>
            <span className="text-sm font-medium tracking-wider text-white/70">
              2024
            </span>
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 text-silver">
            MARABUNTA<br />GRANDE
          </h1>
          
          <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-10 max-w-2xl font-light">
            Founded on strength and reinforced by loyalty, Marabunta Grande stands as one of the most organized forces in Los Santos. Territory is not claimed by noise it is secured through discipline, respect, and execution.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-white text-black hover:bg-white/90 transition-all duration-300 rounded-sm group font-medium uppercase tracking-wider text-sm">
              <Play className="w-5 h-5 fill-current transition-transform group-hover:scale-110" />
              Watch Feature
            </button>
            
            <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-transparent border border-white/20 text-white hover:bg-white/10 transition-all duration-300 rounded-sm font-medium uppercase tracking-wider text-sm">
              <Info className="w-5 h-5" />
              Details
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
