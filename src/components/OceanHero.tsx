import { motion } from 'motion/react';
import { ReactNode } from 'react';

export function OceanBackground({ children, className = "" }: { children?: ReactNode, className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Deep Ocean Animated Background */}
      <div className="absolute inset-0 w-full h-full pointer-events-none opacity-90 mix-blend-screen rounded-inherit">
        {/* Swirling waves effects */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.4, 0.6, 0.4] 
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-[#0d9488]/20 blur-[60px] rounded-full mix-blend-screen"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
            opacity: [0.3, 0.5, 0.3] 
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[50%] -right-[50%] w-[200%] h-[200%] bg-[#0891b2]/20 blur-[80px] rounded-full mix-blend-screen"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2] 
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-0 w-full h-full bg-[#0f766e]/30 blur-[40px] rounded-full mix-blend-lighten"
        />
        <div className="absolute inset-0 bg-[#021013]/60 backdrop-blur-[15px]" />
      </div>

      {/* Grid texture */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDEwaDQwTTAgMjBoNDBNMCAzMGg0ME0xMCAwdjQwTTIwIDB2NDBNMzAgMHY0MCIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDIpIiBzdHJva2Utd2lkdGg9IjEiLz48L3N2Zz4=')] [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)] z-0 pointer-events-none opacity-30" />

      {/* Star/Sparkle accent */}
      <div className="absolute top-4 right-4 opacity-50">
        <div className="w-1 h-4 bg-white/40 blur-[1px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="w-4 h-1 bg-white/40 blur-[1px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* Bottom dots accent */}
      <div className="absolute bottom-4 left-4 flex gap-2 w-full opacity-30 pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-1">
              <div className="w-1 h-1 rounded-full bg-white/40 animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
              <div className="w-0.5 h-0.5 rounded-full bg-white/20 ml-[1px]" />
            </div>
        ))}
      </div>

      {/* Content Area */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
}
