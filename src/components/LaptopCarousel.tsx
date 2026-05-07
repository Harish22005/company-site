import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";

export interface CarouselItemData {
  title: string;
  badge?: string;
  icon: LucideIcon;
  color: string;
}

interface CarouselProps {
  items: CarouselItemData[];
  autoPlayInterval?: number;
}

export function LaptopCarousel({ items, autoPlayInterval = 3500 }: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // initial check
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, autoPlayInterval);
    return () => clearInterval(timer);
  }, [items.length, autoPlayInterval]);

  const getPositionStyles = (index: number) => {
    const total = items.length;
    let distance = index - currentIndex;
    
    if (distance > Math.floor(total / 2)) {
      distance -= total;
    } else if (distance < -Math.floor(total / 2)) {
      distance += total;
    }

    const xOffset1 = isMobile ? 80 : 150;
    const yOffset1 = isMobile ? 60 : 120;
    
    const xOffset2 = isMobile ? 150 : 300;
    const yOffset2 = isMobile ? 120 : 240;

    const xOffset3 = isMobile ? 220 : 400;

    if (distance === 0) {
      return {
        x: 'calc(-50% + 0px)',
        y: '-50%',
        scale: 1,
        zIndex: 10,
        opacity: 1,
      };
    } else if (Math.abs(distance) === 1) {
      return {
        x: distance > 0 ? `calc(-50% + ${xOffset1}px)` : `calc(-50% - ${xOffset1}px)`,
        y: distance > 0 ? `calc(-50% - ${yOffset1}px)` : `calc(-50% + ${yOffset1}px)`,
        scale: 0.8,
        zIndex: 5,
        opacity: 0.7,
      };
    } else if (Math.abs(distance) === 2) {
      return {
        x: distance > 0 ? `calc(-50% + ${xOffset2}px)` : `calc(-50% - ${xOffset2}px)`,
        y: distance > 0 ? `calc(-50% - ${yOffset2}px)` : `calc(-50% + ${yOffset2}px)`,
        scale: 0.6,
        zIndex: 1,
        opacity: 0.4,
      };
    } else {
      return {
        x: distance > 0 ? `calc(-50% + ${xOffset3}px)` : `calc(-50% - ${xOffset3}px)`,
        y: '-50%',
        scale: 0.4,
        zIndex: 0,
        opacity: 0,
      };
    }
  };

  return (
    <div className="relative w-full h-[300px] md:h-[500px] flex items-center justify-center overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-purple-500/10 blur-[120px] rounded-full" />

      {items.map((item, index) => {
        const style = getPositionStyles(index);
        
        return (
          <motion.div
            key={item.title}
            className="absolute top-1/2 left-1/2 w-[280px] h-[180px] md:w-[600px] md:h-[380px] rounded-xl md:rounded-3xl p-[2px] shadow-2xl cursor-pointer"
            animate={style}
            transition={{ type: "spring", stiffness: 150, damping: 20 }}
            onClick={() => setCurrentIndex(index)}
            style={{ 
              transformOrigin: "center center",
            }}
          >
            {/* Card Content wrapper */}
            <div className={`w-full h-full rounded-xl md:rounded-3xl bg-gradient-to-br ${item.color} p-[1px] overflow-hidden relative shadow-[0_20px_50px_rgba(0,0,0,0.5)]`}>
              {/* Inner Screen */}
              <div className="w-full h-full rounded-xl md:rounded-3xl bg-[#0a0f1c] relative overflow-hidden flex flex-col justify-center items-center text-center p-6 border border-white/10">
                
                {/* Content */}
                <div className="relative z-10 flex flex-col items-center justify-center h-full">
                  <div className={`w-16 h-16 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br ${item.color} p-[1px] mb-4 md:mb-8 transition-transform group-hover:scale-110`}>
                    <div className="w-full h-full bg-[#111827] rounded-2xl flex items-center justify-center">
                      <item.icon className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] w-8 h-8 md:w-12 md:h-12" />
                    </div>
                  </div>
                  
                  <h3 className="text-xl md:text-3xl font-bold text-white mb-2 md:mb-4">{item.title}</h3>
                  
                  {item.badge && (
                    <span className="text-[10px] md:text-sm px-3 md:px-4 auto bg-white/10 text-white py-1 md:py-1.5 rounded-full uppercase tracking-widest font-semibold border border-white/10">
                      {item.badge}
                    </span>
                  )}
                </div>

                {/* Ambient glow in the card */}
                <div className={`absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br ${item.color} blur-[50px] opacity-20 pointer-events-none`} />
                <div className={`absolute -top-20 -left-20 w-40 h-40 bg-gradient-to-br ${item.color} blur-[50px] opacity-20 pointer-events-none`} />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
