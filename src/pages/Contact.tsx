import { useEffect } from 'react';
import { motion, useAnimation } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { MapPin, Phone, Mail, Instagram, Linkedin, Send } from 'lucide-react';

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

export function Contact() {
  return (
    <div className="flex flex-col min-h-screen pt-24 pb-20 relative bg-[#050505] overflow-hidden">
      
      {/* Background */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Page Header */}
      <section className="py-20 text-center px-6 relative z-10">
        <FadeInWhenVisible>
          <h1 className="text-4xl md:text-6xl font-black font-heading mb-6 tracking-tight">
            Get In <span className="text-gradient">Touch</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
            Have a project in mind? Let's discuss how we can help bring your vision to life.
          </p>
        </FadeInWhenVisible>
      </section>

      {/* Contact Form & Info Grid */}
      <section className="py-10 relative z-10">
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div className="space-y-8">
              <FadeInWhenVisible>
                <div className="glassmorphism p-8 rounded-3xl hover:border-blue-500/50 transition-colors flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white transition-all shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Our Location</h3>
                    <p className="text-gray-400 leading-relaxed">
                      CFW3+WVR, Kullampalayam,<br />
                      Gobichettipalayam,<br />
                      Tamil Nadu 638476
                    </p>
                  </div>
                </div>
              </FadeInWhenVisible>

              <FadeInWhenVisible delay={0.2}>
                <div className="glassmorphism p-8 rounded-3xl hover:border-purple-500/50 transition-colors flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-500 group-hover:scale-110 group-hover:bg-purple-500 group-hover:text-white transition-all shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Email Us</h3>
                    <a href="mailto:info@thiran360ai.com" className="text-gray-400 hover:text-white transition-colors">
                      info@thiran360ai.com
                    </a>
                  </div>
                </div>
              </FadeInWhenVisible>

              {/* Follow Us */}
              <FadeInWhenVisible delay={0.4}>
                <div className="pt-8">
                  <h3 className="text-2xl font-bold font-heading mb-4">Follow Us</h3>
                  <p className="text-gray-400 mb-6">Stay connected with us for updates and opportunities.</p>
                  <div className="flex items-center gap-4">
                    <motion.a 
                      whileHover={{ scale: 1.1, y: -4 }}
                      href="https://www.instagram.com/thiran_360_ai?igsh=MWFmZGN6d3dmbmM0NQ=="
                      target="_blank"
                      rel="noreferrer"
                      className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center text-white shadow-lg hover:shadow-[0_0_20px_rgba(236,72,153,0.5)] transition-all"
                    >
                      <Instagram size={20} />
                    </motion.a>
                    <motion.a 
                      whileHover={{ scale: 1.1, y: -4 }}
                      href="https://linkedin.com/in/manickavasagarg"
                      target="_blank"
                      rel="noreferrer"
                      className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-lg hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all"
                    >
                      <Linkedin size={20} />
                    </motion.a>
                  </div>
                </div>
              </FadeInWhenVisible>
            </div>

            {/* Form */}
            <FadeInWhenVisible delay={0.3}>
              <div className="glassmorphism p-10 rounded-[32px] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 pointer-events-none" />
                <h3 className="text-3xl font-bold mb-8 relative z-10">Send us a message</h3>
                
                <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400">First Name</label>
                      <input 
                        type="text" 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                        placeholder="John"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400">Last Name</label>
                      <input 
                        type="text" 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                        placeholder="Doe"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Email Address</label>
                    <input 
                      type="email" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Message</label>
                    <textarea 
                      rows={5}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all resize-none"
                      placeholder="How can we help you?"
                    ></textarea>
                  </div>
                  <button className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold tracking-wide hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all flex items-center justify-center gap-2 group">
                    Send Message
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>
              </div>
            </FadeInWhenVisible>
          </div>
        </div>
      </section>

     {/* Meet Our CEO Section */}
<section className="py-24 relative overflow-hidden mt-10">
  <div className="absolute inset-0 bg-blue-900/10 border-y border-white/5" />
  
  <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
    <FadeInWhenVisible>
      <h2 className="text-3xl md:text-5xl font-bold font-heading mb-16">
        Meet Our CEO
      </h2>

      <div className="flex flex-col items-center justify-center">
        
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="relative w-48 h-48 rounded-full p-1 bg-gradient-to-r from-blue-500 to-purple-500 shadow-[0_0_50px_rgba(168,85,247,0.3)] mb-8"
        >
          <div className="w-full h-full rounded-full bg-[#121a2f] border-4 border-[#050505] flex items-center justify-center overflow-hidden relative">
            
            <div className="w-1/2 h-1/2 bg-blue-500/20 rounded-full blur-xl absolute" />

            <img
              src="https://cdn.phototourl.com/free/2026-05-07-a3204f27-cf74-4771-8a55-11334c7c1606.jpg"
              alt="Maanickavasagar G"
              className="w-full h-full object-cover relative z-10"
            />
          </div>
        </motion.div>

        <h3 className="text-3xl font-bold mb-2">
          Maanickavasagar G
        </h3>

        <p className="text-purple-400 font-medium tracking-widest uppercase text-sm mb-10">
          Chief Executive Officer & Founder
        </p>

        <div className="relative max-w-3xl mx-auto">
          <span className="absolute -top-10 -left-10 text-8xl text-white/5 font-serif">
            "
          </span>

          <p className="text-xl md:text-2xl text-gray-300 font-light italic leading-relaxed relative z-10">
            At Thiran, our vision is to empower innovation through intelligence — creating tech that doesn't just work, but inspires.
          </p>

          <span className="absolute -bottom-10 -right-10 text-8xl text-white/5 font-serif rotate-180">
            "
          </span>
        </div>
      </div>
    </FadeInWhenVisible>
  </div>
</section>

      {/* Google Maps iframe */}
      <section className="h-96 w-full relative z-10 filter grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15642.4430489956!2d77.42621051515569!3d11.436154316047585!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba93d7c499298bf%3A0xe54db2471bcca1e9!2sGobichettipalayam%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1714571987550!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>

    </div>
  );
}
