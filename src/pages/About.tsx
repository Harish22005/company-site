import { useEffect } from 'react';
import { motion, useAnimation } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Target, Lightbulb, Compass, Cloud, Server, Database } from 'lucide-react';
import { OceanBackground } from '../components/OceanHero';
import { LaptopCarousel } from '../components/LaptopCarousel';

const FadeInWhenVisible = ({ children, delay = 0, className = "" }: any) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial="hidden"
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      variants={{
        visible: { opacity: 1, y: 0 },
        hidden: { opacity: 0, y: 40 }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export function About() {
  return (
    <div className="flex flex-col min-h-screen pt-24 pb-20 bg-[#010409]">
      {/* Page Header */}
      <section className="py-20 relative text-center px-6">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-64 bg-purple-600/10 blur-[100px] rounded-full pointer-events-none" />
        <FadeInWhenVisible>
          <h1 className="text-4xl md:text-6xl font-black font-heading mb-6 tracking-tight">
            About <span className="text-gradient">Thiran360AI</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto font-light">
            A Global Software Powerhouse Where Innovation Meets Excellence
          </p>
        </FadeInWhenVisible>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <FadeInWhenVisible className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading">The Story Behind Our Name</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-6 rounded-full" />
          </FadeInWhenVisible>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: "Thiran", 
                desc: "The name ‘Thiran’ symbolizes talent and ability—qualities that define our team and shape the way we approach every project with creativity and precision.",
                color: "from-blue-500 to-cyan-400"
              },
              { 
                title: "360° Approach", 
                desc: "‘360’ represents our all-encompassing approach to development—one that considers every angle and delivers holistic solutions.",
                color: "from-purple-500 to-pink-500"
              },
              { 
                title: "Artificial Intelligence", 
                desc: "‘AI’ reflects our commitment to harnessing artificial intelligence to create forward-thinking, transformative experiences.",
                color: "from-indigo-500 to-blue-500"
              }
            ].map((item, i) => (
              <FadeInWhenVisible key={item.title} delay={i * 0.2} className="h-full">
                <OceanBackground className="h-full rounded-[24px] p-[1px] group transition-all duration-300 hover:shadow-[0_0_30px_rgba(14,165,233,0.3)]">
                  <div className="relative bg-[#0a0f1c]/80 backdrop-blur-sm p-10 rounded-[23px] h-full z-10 border border-white/5 group-hover:border-white/10 transition-colors">
                    <h3 className="text-2xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-200">{item.title}</h3>
                    <p className="text-gray-300 leading-relaxed font-light">{item.desc}</p>
                  </div>
                </OceanBackground>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 relative bg-black/40 border-y border-white/5">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <FadeInWhenVisible delay={0.1}>
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-blue-500/10 flex items-center justify-center mb-6 text-blue-400 shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                  <Compass size={36} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-gray-400 text-lg leading-relaxed">To become a global leader in intelligent digital transformation—empowering industries through AI, design, and innovation.</p>
              </div>
            </FadeInWhenVisible>
            
            <FadeInWhenVisible delay={0.3}>
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-purple-500/10 flex items-center justify-center mb-6 text-purple-400 shadow-[0_0_30px_rgba(168,85,247,0.2)]">
                  <Target size={36} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-gray-400 text-lg leading-relaxed">To craft future-ready experiences by blending creativity, technology, and strategy—driven by purpose, fueled by passion.</p>
              </div>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.5}>
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-pink-500/10 flex items-center justify-center mb-6 text-pink-400 shadow-[0_0_30px_rgba(236,72,153,0.2)]">
                  <Lightbulb size={36} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Innovation</h3>
                <p className="text-gray-400 text-lg leading-relaxed">We constantly push boundaries, harnessing emerging technologies to shape intelligent solutions.</p>
              </div>
            </FadeInWhenVisible>
          </div>
        </div>
      </section>

      {/* Tie-ups Section */}
      <section className="py-24 overflow-hidden relative w-full">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
          <FadeInWhenVisible className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6">Our Partner Tie-ups</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Collaborating with global tech giants to deliver robust and scalable solutions.</p>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={0.2}>
            <LaptopCarousel 
              items={[
                { title: "AWS Partner", badge: "Advanced Technology Partner", icon: Cloud, color: "from-orange-400 to-orange-600" },
                { title: "Microsoft Azure", badge: "Cloud Solution Provider", icon: Server, color: "from-blue-400 to-blue-600" },
                { title: "Oracle", badge: "Gold Level Partner", icon: Database, color: "from-red-400 to-red-600" }
              ]} 
              autoPlayInterval={3500} 
            />
          </FadeInWhenVisible>
        </div>
      </section>
    </div>
  );
}
