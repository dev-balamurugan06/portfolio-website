import { motion } from 'framer-motion';
import { FiArrowUp, FiGithub, FiInstagram, FiLinkedin, FiMail } from 'react-icons/fi';
import { portfolioData } from '@/data/portfolio';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: FiGithub, url: portfolioData.social.github, label: 'GitHub' },
    { icon: FiLinkedin, url: portfolioData.social.linkedin, label: 'LinkedIn' },
    { icon: FiInstagram, url: portfolioData.social.instagram, label: 'Instagram' },
    { icon: FiMail, url: `mailto:${portfolioData.social.email}`, label: 'Email' },
  ];

  return (
    <motion.footer
      className="glass border-t border-cyan-400/20 py-8 sm:py-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          {/* Social Links */}
          <motion.div className="flex gap-4 sm:gap-6">
            {socialLinks.map(({ icon: Icon, url, label }) => (
              <motion.a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="w-10 h-10 flex items-center justify-center text-cyan-400 hover:text-magenta-500 transition-colors rounded-lg neon-border"
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </motion.div>

          {/* Copyright */}
          <motion.div className="text-gray-400 text-xs sm:text-sm text-center order-last md:order-none">
            <p>© 2025 {portfolioData.name}. All rights reserved.</p>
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
