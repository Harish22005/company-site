import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LucideIcon } from "lucide-react";

export interface CarouselItemData {
  title: string;
  desc?: string;
  badge?: string;
  icon: LucideIcon;
  color: string;
}

interface CarouselProps {
  items: CarouselItemData[];
  autoPlayInterval?: number;
}

export function PhoneCarousel({ items, autoPlayInterval = 3000 }: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, autoPlayInterval);
    return () => clearInterval(timer);
  }, [items.length, autoPlayInterval]);

  const getPositionStyles = (index: number) => {
    const total = items.length;
    
    // Determine the distance from the current index (-1, 0, 1)
    // We want it to wrap around cleanly
    let distance = index - currentIndex;
    
    // Normalize distance to be within -half to +half of the array
    if (distance > Math.floor(total / 2)) {
      distance -= total;
    } else if (distance < -Math.floor(total / 2)) {
      distance += total;
    }

    // Is it visible? Only the center and immediate neighbors (or we can show 5)
    // The Jitter layout usually shows 3 items prominently: Center, left, right
    if (distance === 0) {
      return {
        x: 'calc(-50% + 0px)',
        y: '-50%',
        scale: 1,
        rotateY: 0,
        rotateZ: 0,
        zIndex: 10,
        opacity: 1,
      };
    } else if (distance === 1 || Math.abs(distance) === 1) {
      return {
        x: distance > 0 ? 'calc(-50% + 250px)' : 'calc(-50% - 250px)',
        y: '-50%',
        scale: 0.85,
        rotateY: distance > 0 ? -15 : 15,
        rotateZ: distance > 0 ? 5 : -5,
        zIndex: 5,
        opacity: 0.8,
      };
    } else if (distance === 2 || Math.abs(distance) === 2) {
      return {
        x: distance > 0 ? 'calc(-50% + 400px)' : 'calc(-50% - 400px)',
        y: '-50%',
        scale: 0.7,
        rotateY: distance > 0 ? -25 : 25,
        rotateZ: distance > 0 ? 10 : -10,
        zIndex: 1,
        opacity: 0.4,
      };
    } else {
      return {
        x: distance > 0 ? 'calc(-50% + 600px)' : 'calc(-50% - 600px)',
        y: '-50%',
        scale: 0.5,
        rotateY: 0,
        rotateZ: 0,
        zIndex: 0,
        opacity: 0,
      };
    }
  };

  return (
    <div className="relative w-full h-[550px] flex items-center justify-center perspective-[1000px] overflow-hidden">
      {/* Background glow behind the carousel */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-blue-500/10 blur-[100px] rounded-full" />

      {items.map((item, index) => {
        const style = getPositionStyles(index);
        
        return (
          <motion.div
            key={item.title}
            className="absolute top-1/2 left-1/2 w-[300px] h-[480px] rounded-[40px] p-[2px] shadow-2xl cursor-pointer"
            animate={style}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            onClick={() => setCurrentIndex(index)}
            style={{ 
              transformOrigin: "center center",
              transformStyle: "preserve-3d" 
            }}
          >
            {/* Phone Bezel */}
            <div className={`w-full h-full rounded-[38px] bg-gradient-to-br ${item.color} p-1 overflow-hidden relative shadow-[0_30px_60px_rgba(0,0,0,0.5)]`}>
              {/* Inner Screen */}
              <div className="w-full h-full rounded-[34px] bg-[#0a0f1c] relative overflow-hidden flex flex-col pt-16 pb-8 px-6 text-center border border-white/10">
                {/* iPhone Dynamic Island Notch fake */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full z-20" />
                
                {/* Content */}
                <div className="relative z-10 flex flex-col items-center h-full">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${item.color} p-[1px] mb-8`}>
                    <div className="w-full h-full bg-[#111827] rounded-[15px] flex items-center justify-center">
                      <item.icon className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" size={36} />
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 leading-tight">{item.title}</h3>
                  
                  {item.badge && (
                    <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/90 mb-4 inline-block font-semibold uppercase tracking-wider border border-white/10">
                      {item.badge}
                    </span>
                  )}
                  
                  {item.desc && (
                    <p className="text-sm text-gray-300 font-light leading-relaxed mt-2 line-clamp-4">
                      {item.desc}
                    </p>
                  )}
                </div>

                {/* Ambient glow in the phone screen */}
                <div className={`absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br ${item.color} blur-[50px] opacity-20`} />
                <div className={`absolute -top-20 -left-20 w-40 h-40 bg-gradient-to-br ${item.color} blur-[50px] opacity-20`} />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
