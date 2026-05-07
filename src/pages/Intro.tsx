import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { BrainCircuit } from 'lucide-react';

export function Intro() {
  const [isPlaying, setIsPlaying] = useState(false);
  const navigate = useNavigate();

  const handleStart = () => {
    setIsPlaying(true);
    
    // Total animation time is about 4.5 seconds before navigating to the main page
    setTimeout(() => {
      navigate('/home');
    }, 4500);
  };

  return (
    <div className="relative min-h-screen bg-[#010409] flex items-center justify-center overflow-hidden font-sans">
      {/* Background Animated Blobs for the Intro static screen */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[40%] h-[40%] bg-[#0ea5e9]/10 blur-[120px] rounded-full mix-blend-screen animate-[pulse_4s_ease-in-out_infinite]" />
        <div className="absolute bottom-1/4 right-1/4 w-[40%] h-[40%] bg-[#22d3ee]/10 blur-[120px] rounded-full mix-blend-screen animate-[pulse_6s_ease-in-out_infinite]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-[#38bdf8]/5 blur-[150px] rounded-full mix-blend-screen animate-[pulse_5s_ease-in-out_infinite]" />
      </div>

      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L3N2Zz4=')] [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_100%)] z-0 pointer-events-none" />

      {/* Intro Button State */}
      <AnimatePresence>
        {!isPlaying && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="z-10 flex flex-col items-center gap-12"
          >
            {/* Floating Logo Mark */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#22d3ee] to-[#0ea5e9] blur-[40px] opacity-30 rounded-full" />
              <div className="w-32 h-32 rounded-full glassmorphism flex items-center justify-center shadow-[0_0_50px_rgba(34,211,238,0.15)] bg-gradient-to-tr from-[#22d3ee]/5 to-[#0ea5e9]/10 relative z-10 border border-white/5 backdrop-blur-md">
                <BrainCircuit size={56} className="text-[#38bdf8] drop-shadow-[0_0_15px_rgba(56,189,248,0.5)]" />
              </div>
            </motion.div>

            {/* Start Button */}
            <button 
              onClick={handleStart}
              className="px-12 py-5 rounded-full bg-white/5 text-white font-heading font-black text-2xl tracking-[0.2em] hover:bg-white/10 border border-white/10 hover:border-[#0ea5e9]/50 transition-all duration-500 shadow-[0_0_0_rgba(14,165,233,0)] hover:shadow-[0_0_40px_rgba(14,165,233,0.3)] group relative overflow-hidden flex items-center gap-4 backdrop-blur-md"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#22d3ee]/20 to-[#0284c7]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-white to-white group-hover:from-[#cffafe] group-hover:to-[#38bdf8] transition-all duration-300">THIRAN 360 AI</span>
            </button>
            <motion.p 
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="text-[#7dd3fc]/50 tracking-[0.3em] text-xs uppercase cursor-pointer hover:text-[#7dd3fc] transition-colors -mt-4 font-medium" 
              onClick={handleStart}
            >
              Click to Initialize
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Epic CSS/Framer Animation Sequence */}
      <AnimatePresence>
        {isPlaying && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: "blur(20px)" }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-50 bg-[#000205] flex flex-col items-center justify-center pointer-events-none overflow-hidden"
          >
             {/* Space/Starfield effect background zooming in */}
             <motion.div 
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: [0, 1, 1], scale: [0.8, 1.2, 1.5] }}
               transition={{ duration: 4.5, ease: "linear" }}
               className="absolute inset-0 flex items-center justify-center opacity-40 mix-blend-screen"
             >
                <div className="absolute w-[200vw] h-[200vh] bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.1)_0%,transparent_50%)]" />
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNikiLz48L3N2Zz4=')] [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_100%)]" />
             </motion.div>

             {/* Center Flash & Shockwave */}
             <motion.div 
               initial={{ scale: 0, opacity: 0 }}
               animate={{ scale: [0, 2, 5, 20], opacity: [0, 1, 0.5, 0] }}
               transition={{ duration: 2.5, ease: "easeOut", delay: 0.2 }}
               className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-32 sm:h-32 rounded-full border-2 border-[#38bdf8] shadow-[0_0_60px_#38bdf8] mix-blend-screen z-10"
             />
             <motion.div 
               initial={{ scale: 0, opacity: 0 }}
               animate={{ scale: [0, 2, 0], opacity: [0, 1, 0] }}
               transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
               className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 sm:w-64 sm:h-64 bg-white rounded-full blur-[60px] mix-blend-screen z-10"
             />

             {/* Text Reveal */}
             <motion.div 
               initial={{ opacity: 0, scale: 2, filter: "blur(20px)" }}
               animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
               transition={{ duration: 1.5, ease: "easeOut", delay: 0.8 }}
               className="relative z-30 flex flex-col items-center justify-center w-full px-4"
             >
               {/* Decorative top line */}
               <motion.div 
                 initial={{ scaleX: 0, opacity: 0 }}
                 animate={{ scaleX: 1, opacity: 1 }}
                 transition={{ delay: 1.5, duration: 1, ease: "easeInOut" }}
                 className="w-full max-w-[280px] sm:max-w-md md:max-w-xl h-[1px] bg-gradient-to-r from-transparent via-[#38bdf8] to-transparent shadow-[0_0_15px_#38bdf8] mb-4 sm:mb-6 md:mb-8"
               />
               
               <h1 
                 className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-black text-transparent bg-clip-text drop-shadow-[0_0_25px_rgba(56,189,248,0.6)] text-center tracking-widest sm:tracking-[0.2em] md:tracking-[0.3em] uppercase leading-tight"
                 style={{ 
                   backgroundImage: "linear-gradient(180deg, #ffffff 0%, #7dd3fc 40%, #0284c7 100%)",
                 }}
               >
                 THIRAN 360 AI
               </h1>
               
               {/* Decorative bottom line */}
               <motion.div 
                 initial={{ scaleX: 0, opacity: 0 }}
                 animate={{ scaleX: 1, opacity: 1 }}
                 transition={{ delay: 1.5, duration: 1, ease: "easeInOut" }}
                 className="w-full max-w-[280px] sm:max-w-md md:max-w-xl h-[1px] bg-gradient-to-r from-transparent via-[#38bdf8] to-transparent shadow-[0_0_15px_#38bdf8] mt-4 sm:mt-6 md:mt-8"
               />
               
               {/* Subtitle / Tagline fade in */}
               <motion.p
                 initial={{ opacity: 0, y: 15 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 1, delay: 2.2 }}
                 className="mt-6 sm:mt-8 text-[#7dd3fc] tracking-[0.3em] sm:tracking-[0.4em] text-[10px] sm:text-xs md:text-sm font-medium uppercase drop-shadow-[0_0_10px_rgba(125,211,252,0.5)]"
               >
                 System Initialized
               </motion.p>
             </motion.div>             
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
