import { motion } from 'framer-motion';
import { FiArrowUp } from 'react-icons/fi';
import { portfolioData } from '@/data/portfolio';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.footer
      className="glass border-t border-cyan-400/20 py-8 sm:py-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container">
        <div className="grid grid-cols-[3rem_minmax(0,1fr)_3rem] items-center">
          <span aria-hidden="true" />

          {/* Copyright */}
          <motion.div className="text-gray-400 text-xs sm:text-sm text-center">
            <p>&copy; 2025 {portfolioData.name}. All rights reserved.</p>
            <p className="text-xs text-gray-500 mt-1">Crafted with React, Vite & Tailwind CSS</p>
          </motion.div>

          {/* Back to Top Button */}
          <motion.button
            onClick={scrollToTop}
            className="neon-border p-3 rounded-lg hover:bg-cyan-400/10 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Back to top"
          >
            <FiArrowUp className="text-cyan-400" size={20} />
          </motion.button>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
