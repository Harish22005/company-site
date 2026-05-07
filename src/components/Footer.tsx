import { NavLink } from 'react-router-dom';
import { BrainCircuit, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';

export function Footer() {
  return (
    <footer className="relative bg-[#050505] border-t border-white/10 pt-20 pb-10 overflow-hidden">
      {/* Animated Top Border Glow */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[50px] bg-purple-500/10 blur-[50px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand Col */}
          <div className="space-y-6">
            <NavLink to="/home" className="flex items-center gap-2 group inline-flex">
              <div className="bg-gradient-to-tr from-blue-500 to-purple-500 p-2 rounded-lg text-white">
                <BrainCircuit size={28} />
              </div>
              <span className="text-xl md:text-2xl font-bold font-heading text-white tracking-wide">
                Thiran<span className="font-light">360</span>AI
              </span>
            </NavLink>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              A Global Software Powerhouse Where Innovation Meets Excellence. Empowering industries through AI, design, and innovation.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-4">
              <motion.a
                whileHover={{ y: -3, scale: 1.1 }}
                href="https://www.instagram.com/thiran_360_ai?igsh=MWFmZGN6d3dmbmM0NQ=="
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-purple-500 hover:glow-purple transition-all"
              >
                <Instagram size={18} />
              </motion.a>
              <motion.a
                whileHover={{ y: -3, scale: 1.1 }}
                href="https://linkedin.com/in/manickavasagarg"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500 hover:glow-blue transition-all"
              >
                <Linkedin size={18} />
              </motion.a>
              <motion.a
                whileHover={{ y: -3, scale: 1.1 }}
                href="mailto:info@thiran360ai.com"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-pink-500 transition-all"
              >
                <Mail size={18} />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'About', 'Services', 'Products', 'Contact'].map((item) => (
                <li key={item}>
                  <NavLink
                    to={item === 'Home' ? '/home' : `/${item.toLowerCase()}`}
                    className="text-gray-400 hover:text-white hover:pl-2 transition-all duration-300 text-sm"
                  >
                    {item}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">Web Development</li>
              <li className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">Android & iOS</li>
              <li className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">IoT Solutions</li>
              <li className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">Backend & DevOps</li>
              <li className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">Digital Marketing</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-purple-500 shrink-0 mt-0.5" size={18} />
                <span className="text-gray-400 text-sm leading-relaxed">
                  CFW3+WVR, Kullampalayam,<br />
                  Gobichettipalayam,<br />
                  Tamil Nadu 638476
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-blue-500 shrink-0" size={18} />
                <a href="mailto:info@thiran360ai.com" className="text-gray-400 text-sm hover:text-white transition-colors">
                  info@thiran360ai.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Thiran360AI. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Designed for the Future.
          </p>
        </div>
      </div>
    </footer>
  );
}
