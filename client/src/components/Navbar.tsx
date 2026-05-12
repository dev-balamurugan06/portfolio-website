import { motion } from 'framer-motion';
import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

const scrollToSection = (sectionId: string) => {
    setIsOpen(false);
    setTimeout(() => {
      const element = document.getElementById(sectionId.toLowerCase());
      if (element) {
        const navbarHeight = 80;
        const elementTop = element.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({ top: elementTop - navbarHeight, behavior: 'smooth' });
      }
    }, 300);
  };

  return (
    <motion.nav
      className="fixed top-0 w-full z-50 glass"
      initial={{ opacity: 0, y: -100 }}
      animate={{ opacity: 1, y: 0 }}
      
      transition={{ duration: 0.6 }}
    >
      <div className="container flex justify-between items-center py-4">
        {/* Logo */}
        <motion.div
          className="text-2xl font-bold neon-glow"
          whileHover={{ scale: 1.1 }}
        >
          <span className="text-cyan-400">&lt;</span>
          <span className="text-white">Portfolio</span>
          <span className="text-cyan-400">/&gt;</span>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8">
          {navItems.map((item, index) => (
            <motion.button
              key={item}
              onClick={() => scrollToSection(item)}
              className="text-gray-300 hover:text-cyan-400 transition-colors relative group"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-magenta-500 group-hover:w-full transition-all duration-300" />
            </motion.button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          className="md:hidden text-cyan-400 text-2xl p-2 rounded-lg hover:bg-cyan-400/10 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          whileTap={{ scale: 0.9 }}
          aria-label="Toggle menu"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        className="md:hidden glass border-t border-cyan-400/20"
        style={{ overflow: 'hidden' }}
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: isOpen ? 1 : 0, height: isOpen ? 'auto' : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="container py-4 flex flex-col gap-2">
          {navItems.map((item) => (
            <motion.button
              key={item}
              onClick={() => scrollToSection(item)}
              className="text-gray-300 hover:text-cyan-400 transition-colors text-left py-3 px-2 text-base font-medium border-b border-cyan-400/10 last:border-0 w-full"
              style={{ pointerEvents: isOpen ? 'auto' : 'none' }}
              whileHover={{ x: 10 }}
              whileTap={{ scale: 0.97 }}
            >
              {item}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.nav>
  );
};

export default Navbar;
