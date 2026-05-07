import { useEffect } from 'react';
import { motion, useAnimation } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Code2, Cpu, Globe, Rocket, Shield, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import CountUp from 'react-countup';

// Reusable animation wrapper
const FadeInWhenVisible = ({ children, delay = 0, className = "" }) => {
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

export function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[#03050a]">
        {/* Animated Background blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#c084fc]/20 blur-[120px] rounded-full mix-blend-screen animate-blob" />
          <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] bg-[#22d3ee]/20 blur-[120px] rounded-full mix-blend-screen animate-blob animation-delay-2000" />
          <div className="absolute bottom-[-20%] left-[20%] w-[50%] h-[50%] bg-[#ec4899]/20 blur-[120px] rounded-full mix-blend-screen animate-blob animation-delay-4000" />
        </div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L3N2Zz4=')] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)] z-0" />

        <div className="container relative z-10 mx-auto px-6 lg:px-12 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full glassmorphism mb-8 border-[#c084fc]/30 shadow-[0_0_20px_rgba(192,132,252,0.2)]"
          >
            <span className="w-2 h-2 rounded-full bg-[#22d3ee] animate-pulse" />
            <span className="text-sm font-semibold text-gray-200 uppercase tracking-wider">Empowering The Future with AI</span>
          </motion.div>

          {/* Staggered Heading Animation */}
          <div className="overflow-hidden pb-4">
            <motion.h1 
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl lg:text-[5.5rem] font-black font-heading tracking-tighter mb-4 leading-[1.1]"
            >
              We Build <br className="hidden md:block" />
              <span className="text-gradient drop-shadow-2xl">
                Digital Experiences
              </span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mb-12"
          >
            Crafting innovative technology solutions that transform businesses and elevate user experiences in an AI-driven world.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 mt-4"
          >
            <Link to="/contact" className="relative group px-8 py-4 rounded-full bg-white text-[#03050a] font-bold text-lg overflow-hidden flex items-center justify-center gap-3">
              <div className="absolute inset-0 bg-gradient-to-r from-[#22d3ee] via-[#c084fc] to-[#ec4899] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10 group-hover:text-white transition-colors">Start Your Project</span>
              <ArrowRight className="relative z-10 group-hover:translate-x-1 group-hover:text-white transition-transform" />
            </Link>
            <Link to="/services" className="px-8 py-4 rounded-full glassmorphism text-white font-semibold text-lg hover:border-[#c084fc]/50 hover:bg-white/10 transition-all duration-300 flex items-center justify-center shadow-[0_0_0_rgba(192,132,252,0)] hover:shadow-[0_0_30px_rgba(192,132,252,0.3)]">
              Explore Services
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
        </motion.div>
      </section>

      {/* Statistics Section */}
      <section className="py-24 relative bg-transparent border-t border-white/5">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
            {[
              { label: "Projects Completed", value: 60, suffix: "+" },
              { label: "Tie-ups", value: 40, suffix: "+" },
              { label: "Team Members", value: 48, suffix: "" },
              { label: "Years Experience", value: 5, suffix: "+" },
            ].map((stat, i) => (
              <FadeInWhenVisible key={stat.label} delay={i * 0.1}>
                <div className="flex flex-col items-center p-6 glassmorphism rounded-3xl hover:-translate-y-2 transition-all duration-300">
                  <span className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#22d3ee] to-[#c084fc] mb-2 drop-shadow-md">
                    <CountUp end={stat.value} duration={2.5} enableScrollSpy scrollSpyOnce />
                    {stat.suffix}
                  </span>
                  <span className="text-gray-400 font-medium text-sm tracking-wide uppercase">{stat.label}</span>
                </div>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-900/20 blur-[100px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <FadeInWhenVisible className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6">Why Choose <span className="text-gradient">Thiran360AI</span></h2>
            <p className="text-gray-400 text-lg">We blend creativity, advanced AI, and robust engineering to deliver solutions that put you ahead of the curve.</p>
          </FadeInWhenVisible>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Innovation First", desc: "We constantly push boundaries, harnessing emerging technologies to shape intelligent solutions.", icon: Rocket, color: "text-blue-400", bg: "bg-blue-500/10" },
              { title: "Security & Scale", desc: "Enterprise-grade security paired with cloud-native architectures that scale effortlessly as you grow.", icon: Shield, color: "text-purple-400", bg: "bg-purple-500/10" },
              { title: "Expert Team", desc: "A dedicated group of visionaries, engineers, and designers committed to excellence in every pixel and byte.", icon: Users, color: "text-pink-400", bg: "bg-pink-500/10" },
            ].map((feature, i) => (
              <FadeInWhenVisible key={feature.title} delay={i * 0.2}>
                <div className="glassmorphism p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300 group border-white/5 hover:border-white/20">
                  <div className={`w-14 h-14 rounded-2xl ${feature.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <feature.icon className={feature.color} size={28} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                </div>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6 lg:px-12">
          <FadeInWhenVisible>
            <div className="relative rounded-3xl overflow-hidden glassmorphism border-purple-500/30 p-12 text-center max-w-5xl mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20" />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-black mb-6">Ready to Transform Your Business?</h2>
                <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">Let's discuss how our intelligent solutions can drive your growth and efficiency.</p>
                <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                  Contact Us Today
                </Link>
              </div>
            </div>
          </FadeInWhenVisible>
        </div>
      </section>
    </div>
  );
}
