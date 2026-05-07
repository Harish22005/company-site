import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, BrainCircuit } from 'lucide-react';
import { cn } from '../lib/utils';

const navLinks = [
  { name: 'Home', path: '/home' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Products', path: '/products' },
  { name: 'Contact', path: '/contact' }
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={cn(
          'fixed left-0 right-0 z-50 transition-all duration-500 ease-in-out flex justify-center',
          isScrolled ? 'top-4 px-4' : 'top-0 px-0'
        )}
      >
        <div 
          className={cn(
            'flex justify-between items-center transition-all duration-500 ease-in-out',
            isScrolled 
              ? 'w-full max-w-6xl glassmorphism rounded-full py-3 px-6 lg:px-8 shadow-[0_8px_32px_rgba(0,0,0,0.5)] glow-purple border border-white/10'
              : 'w-full px-6 lg:px-12 py-6 bg-gradient-to-b from-black/80 to-transparent'
          )}
        >
          {/* Logo */}
          <NavLink to="/home" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-tr from-[#22d3ee] to-[#c084fc] p-2 rounded-xl text-white shadow-lg"
            >
              <BrainCircuit size={28} />
            </motion.div>
            <span className="text-xl md:text-2xl font-bold font-heading text-white tracking-wide group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#22d3ee] group-hover:to-[#c084fc] transition-all">
              Thiran<span className="font-light">360</span>AI
            </span>
          </NavLink>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  cn(
                    'relative text-sm font-medium tracking-wide transition-colors duration-300 hover:text-white',
                    isActive ? 'text-white' : 'text-gray-400'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"
                        initial={false}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
            <NavLink
              to="/contact"
              className="px-6 py-2 rounded-full text-sm font-semibold bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-sm transition-all hover:glow-purple hover:border-purple-500/50"
            >
              Get Started
            </NavLink>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-gray-300 hover:text-white transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center pt-20"
          >
            <nav className="flex flex-col items-center gap-8 w-full px-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    cn(
                      'text-2xl font-heading font-medium tracking-wide transition-all',
                      isActive ? 'text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500' : 'text-gray-400 hover:text-white'
                    )
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
