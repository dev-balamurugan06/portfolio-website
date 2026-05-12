import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { containerVariants, itemVariants } from '@/animations/variants';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const About = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="about"
      className="min-h-screen py-20 relative"
      ref={ref}
    >
      <div className="container">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 text-center neon-glow"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          {/* Profile Image */}
          <motion.div variants={itemVariants} className="flex justify-center">
            <motion.div
              className="relative w-56 h-72 sm:w-72 sm:h-96 md:w-96 md:h-[30rem]"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-magenta-500 rounded-lg opacity-20 blur-xl"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
              <div className="relative w-full h-full rounded-lg overflow-hidden neon-border">
                <img
                  src={portfolioData.about.profileImage}
                  alt={portfolioData.name}
                  className="w-full h-full object-cover object-[center_12%]"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div variants={itemVariants} className="space-y-4 sm:space-y-6">
            <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed">
              {portfolioData.about.description}
            </p>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-2 sm:gap-4"
              variants={containerVariants}
            >
              {portfolioData.stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="glass rounded-lg p-3 sm:p-4 text-center"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-xl sm:text-2xl font-bold text-cyan-400">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-400 mt-1 sm:mt-2">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
