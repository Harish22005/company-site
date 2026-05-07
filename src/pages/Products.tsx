import { useEffect } from 'react';
import { motion, useAnimation } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Activity, Briefcase, MonitorPlay, Smartphone } from 'lucide-react';
import { OceanBackground } from '../components/OceanHero';

const FadeInWhenVisible = ({ children, delay = 0, className = "" }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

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

export function Products() {
  const products = [
    {
      title: "IOT - Smart Monitoring & Automation",
      icon: Activity,
      color: "from-blue-500 to-purple-500",
      features: [
        { name: "Home & Industry Automation", desc: "Control lights, manage EB usage, and automate door locks." },
        { name: "Smart Monitoring System", desc: "Combines real-time energy consumption tracking with secure door lock access for both home and industrial use." },
        { name: "GPS Tracking", desc: "Location-based automation and monitoring for enhanced control." }
      ]
    },
    {
      title: "Corporate & Business Automation",
      icon: Briefcase,
      color: "from-purple-500 to-pink-500",
      fullDesc: "Our Corporate & Business Automation solutions streamline operations across departments, ensuring seamless coordination and efficiency. The platform centralizes HR functions such as employee onboarding, attendance, leave, and performance tracking. Task and project management features enable real-time collaboration, deadlines monitoring, and workflow automation. Financial tools allow for accurate budgeting, invoicing, and expense tracking, while integrated modules for bookings and order management improve customer experience and reduce administrative load. This unified ecosystem fosters productivity, transparency, and smarter decision-making for modern businesses."
    },
    {
      title: "Web Applications",
      icon: MonitorPlay,
      color: "from-cyan-500 to-blue-500",
      features: [
        { name: "Capture360", desc: "Real-time site monitoring, resource tracking, and AI-driven insights." },
        { name: "Libro360AI", desc: "Adaptive learning with intelligent recruitment and analytics." },
        { name: "Property360", desc: "Automated digital suite for managing real estate listings, client engagement, and sales operations." }
      ]
    },
    {
      title: "Mobile Applications",
      icon: Smartphone,
      color: "from-pink-500 to-orange-500",
      features: [
        { name: "Ecom360", desc: "Real-time order tracking, route optimization, and delivery automation." },
        { name: "Thiran Telematics", desc: "Fleet management with GPS, fuel efficiency, and maintenance alerts." },
        { name: "Kovais", desc: "Automating customer management, order tracking, and service coordination." }
      ]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen pt-24 pb-20 relative bg-[#010409] overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#c084fc]/10 blur-[150px] rounded-full pointer-events-none mix-blend-screen animate-blob" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#22d3ee]/10 blur-[150px] rounded-full pointer-events-none mix-blend-screen animate-blob animation-delay-2000" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDEwaDQwTTAgMjBoNDBNMCAzMGg0ME0xMCAwdjQwTTIwIDB2NDBNMzAgMHY0MCIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBzdHJva2Utd2lkdGg9IjEiLz48L3N2Zz4=')] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      {/* Page Header */}
      <section className="py-20 text-center px-6 relative z-10">
        <FadeInWhenVisible>
          <h1 className="text-4xl md:text-6xl font-black font-heading mb-6 tracking-tight">
            Our <span className="text-gradient">Products</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light">
            See how we’re reshaping industries with automation, AI, and innovation.
          </p>
        </FadeInWhenVisible>
      </section>

      {/* Products Array */}
      <section className="py-10 relative z-10">
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          <div className="flex flex-col gap-16">
            {products.map((product, i) => (
              <FadeInWhenVisible key={product.title} delay={0.1}>
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="relative p-[1px] rounded-[32px] overflow-hidden group transition-all duration-500 shadow-xl hover:shadow-[0_0_50px_rgba(168,85,247,0.15)]"
                >
                  <OceanBackground className="h-full rounded-[31px]">
                    {/* Animated border line */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${product.color} opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-700 -z-10`} />
                    
                    <div className="relative bg-[#03050a]/70 backdrop-blur-md border border-white/5 group-hover:border-white/20 p-8 md:p-12 rounded-[31px] h-full flex flex-col md:flex-row gap-10 items-start overflow-hidden transition-all duration-300">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] group-hover:bg-white/10 transition-colors pointer-events-none z-0" />

                      
                      {/* Left Icon / Visual Area */}
                      <div className="shrink-0 z-10">
                        <div className={`w-20 h-20 md:w-32 md:h-32 rounded-3xl bg-gradient-to-br ${product.color} p-[1px]`}>
                          <div className="w-full h-full bg-[#050505]/50 backdrop-blur-sm rounded-[23px] flex items-center justify-center relative overflow-hidden">
                            <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-20`} />
                            <product.icon size={48} className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)] z-10" />
                          </div>
                        </div>
                      </div>

                      {/* Right Content */}
                      <div className="flex-1 z-10">
                        <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6 text-white group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.3)] transition-all">{product.title}</h2>
                        
                        {product.fullDesc ? (
                          <p className="text-gray-300 font-light text-lg leading-relaxed">{product.fullDesc}</p>
                        ) : (
                          <div className="grid md:grid-cols-2 gap-8 mt-8">
                            {product.features?.map((feature, idx) => (
                              <div key={idx} className="relative pl-6 before:absolute before:left-0 before:top-2.5 before:w-2 before:h-2 before:rounded-full before:bg-gradient-to-r before:from-blue-400 before:to-purple-400">
                                <h3 className="text-xl font-semibold mb-2 text-white">{feature.name}</h3>
                                <p className="text-gray-300 font-light">{feature.desc}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </OceanBackground>
                </motion.div>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
