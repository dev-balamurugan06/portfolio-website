import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FiArrowDown, FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { portfolioData } from '@/data/portfolio';
import { containerVariants, itemVariants } from '@/animations/variants';

const Hero = () => {
  const [displayedText, setDisplayedText] = useState('');
  const [textIndex, setTextIndex] = useState(0);

  const roles = [
    'Aspiring Software Engineer',
    'Full Stack Developer',
    'Web Developer',
    'Tech Enthusiast',
  ];

  const currentRole = roles[textIndex];

  useEffect(() => {
    if (displayedText.length < currentRole.length) {
      const timer = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }, 50);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setDisplayedText('');
        setTextIndex((prev) => (prev + 1) % roles.length);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [displayedText, currentRole, textIndex]);

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      const navbarHeight = 80;
      const elementTop = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: elementTop - navbarHeight, behavior: 'smooth' });
    }
  };
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Animated Background Gradient */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(0, 217, 255, 0.2) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(255, 0, 110, 0.2) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(0, 217, 255, 0.2) 0%, transparent 50%)',
          ],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="container relative z-10">
        <motion.div
          className="grid md:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            {/* Greeting */}
            <motion.div
              className="text-cyan-400 font-mono text-sm"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              &gt; Welcome to my page
            </motion.div>

            {/* Main Title */}
            <motion.h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold neon-glow">
              {portfolioData.name}
            </motion.h1>

            {/* Typing Animation */}
            <motion.div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">
              <span className="text-cyan-400">&gt;</span>
              <span className="text-magenta-500 ml-2">{displayedText}</span>
              <motion.span
                className="text-cyan-400 ml-1"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
              >
                |
              </motion.span>
            </motion.div>

            {/* Description */}
            <motion.p
              className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed"
              variants={itemVariants}
            >
              {portfolioData.about.intro}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4"
              variants={containerVariants}
            >
              <motion.a
                href="/Balamurugan_Resume.pdf"
                download="Balamurugan_Resume.pdf"
                className="neon-border px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-mono text-sm sm:text-base text-cyan-400 hover:bg-cyan-400/10 transition-all flex items-center justify-center"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 217, 255, 0.8)' }}
                whileTap={{ scale: 0.95 }}
              >
                <FiDownload className="inline mr-2" />
                Download Resume
              </motion.a>

              <motion.button
                onClick={scrollToProjects}
                className="border-2 border-magenta-500 px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-mono text-sm sm:text-base text-magenta-500 hover:bg-magenta-500/10 transition-all"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 0, 110, 0.8)' }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
              </motion.button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex gap-4 sm:gap-6 pt-4"
              variants={containerVariants}
            >
              {[
                { icon: FiGithub, url: portfolioData.social.github, label: 'GitHub' },
                { icon: FiLinkedin, url: portfolioData.social.linkedin, label: 'LinkedIn' },
                { icon: FiMail, url: `mailto:${portfolioData.social.email}`, label: 'Email' },
              ].map(({ icon: Icon, url, label }) => (
                <motion.a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-magenta-500 transition-colors"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon size={28} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Floating Code Block */}
          <motion.div
            className="hidden md:block"
            variants={itemVariants}
          >
            <motion.div
              className="glass rounded-lg p-6 font-mono text-sm"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              whileHover={{ boxShadow: '0 0 30px rgba(0, 217, 255, 0.5)' }}
            >
              <div className="text-cyan-400">
                <div>&lt;Developer /&gt;</div>
                <div className="ml-4 text-gray-300">
                  <div>skills: [</div>
                  <div className="ml-4">
                    <div className="text-magenta-500">"React"</div>
                    <div className="text-magenta-500">"Java"</div>
                    <div className="text-magenta-500">"Python"</div>
                    <div className="text-magenta-500">"MySQL"</div>
                  </div>
                  <div>]</div>
                </div>
                <div>&lt;/Developer&gt;</div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="flex justify-center mt-12 md:mt-0 md:absolute md:bottom-10 md:left-1/2 md:-translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <FiArrowDown className="text-cyan-400 text-2xl" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
