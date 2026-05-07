import { useEffect } from 'react';
import { motion, useAnimation } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Globe, Smartphone, Cpu, Settings, TrendingUp } from 'lucide-react';
import { PhoneCarousel } from '../components/PhoneCarousel';

const FadeInWhenVisible = ({ children, delay = 0, className = "" }: any) => {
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

export function Services() {
  const services = [
    {
      title: "Web Development",
      desc: "Responsive and scalable web applications built using modern frameworks like React, Next.js, and Tailwind CSS.",
      icon: Globe,
      color: "from-blue-500 to-cyan-400"
    },
    {
      title: "Android & iOS Dev",
      desc: "Cross-platform Android and iOS apps built with Flutter and React Native for seamless mobile experiences.",
      icon: Smartphone,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "IoT Solutions",
      desc: "Smart systems including GPS tracking, home automation, and industrial control for connected operations.",
      icon: Cpu,
      color: "from-green-500 to-emerald-400"
    },
    {
      title: "Backend & DevOps",
      desc: "Comprehensive backend development with RESTful APIs, database integration, Docker, Kubernetes, and CI/CD pipelines.",
      icon: Settings,
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Digital Marketing",
      desc: "Data-driven digital marketing strategies including SEO, SEM, and social media campaigns for growth.",
      icon: TrendingUp,
      color: "from-indigo-500 to-blue-500"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen pt-24 pb-20 relative overflow-hidden bg-[#010409]">
      {/* Background Particles/Blur */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Page Header */}
      <section className="py-20 text-center px-6 relative z-10">
        <FadeInWhenVisible>
          <h1 className="text-4xl md:text-6xl font-black font-heading mb-6 tracking-tight">
            Our <span className="text-gradient">Services</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
            We offer comprehensive technology solutions tailored to your business needs.
          </p>
        </FadeInWhenVisible>
      </section>

      {/* Services Mobile Showcase */}
      <section className="py-10 relative z-10 w-full overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
          <FadeInWhenVisible delay={0.2}>
             <PhoneCarousel items={services} autoPlayInterval={3000} />
          </FadeInWhenVisible>
        </div>
      </section>

    </div>
  );
}
