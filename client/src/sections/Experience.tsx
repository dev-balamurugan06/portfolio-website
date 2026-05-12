import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';
import { portfolioData } from '@/data/portfolio';
import { containerVariants, itemVariants } from '@/animations/variants';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const Experience = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="experience"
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
          Professional Experience
        </motion.h2>

        {/* Timeline */}
        <motion.div
          className="max-w-3xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          {portfolioData.experience.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="relative mb-8 sm:mb-12"
              variants={itemVariants}
            >
              {/* Timeline Line */}
              {index !== portfolioData.experience.length - 1 && (
                <motion.div
                  className="absolute left-5 sm:left-8 top-20 sm:top-24 w-1 h-16 sm:h-20 bg-gradient-to-b from-cyan-400 to-magenta-500"
                  initial={{ scaleY: 0 }}
                  animate={isVisible ? { scaleY: 1 } : {}}
                  transition={{ delay: index * 0.2 }}
                />
              )}

              {/* Timeline Dot */}
              <motion.div
                className="absolute left-0 top-0 w-12 sm:w-16 h-12 sm:h-16 flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={isVisible ? { scale: 1 } : {}}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full neon-border flex items-center justify-center bg-background">
                  <FiCheckCircle className="text-cyan-400" size={18} />
                </div>
              </motion.div>

              {/* Experience Card */}
              <motion.div
                className="ml-16 sm:ml-24 glass rounded-lg p-4 sm:p-6"
                whileHover={{ scale: 1.02, x: 10 }}
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2 gap-2 sm:gap-0">
                  <div>
                    <h3 className="text-lg sm:text-2xl font-bold text-cyan-400">
                      {exp.title}
                    </h3>
                    <p className="text-magenta-500 font-mono text-xs sm:text-sm">
                      {exp.company}
                    </p>
                  </div>
                  <span className="text-xs text-gray-500 whitespace-nowrap sm:text-right">
                    {exp.duration}
                  </span>
                </div>

                <p className="text-gray-300 text-sm mb-4">
                  {exp.description}
                </p>

                {/* Achievements */}
                <div className="space-y-1 sm:space-y-2">
                  {exp.achievements.map((achievement, achIndex) => (
                    <motion.div
                      key={achIndex}
                      className="flex items-start gap-2 sm:gap-3 text-gray-400 text-xs sm:text-sm"
                      initial={{ opacity: 0, x: -10 }}
                      animate={isVisible ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: index * 0.2 + achIndex * 0.1 }}
                    >
                      <span className="text-cyan-400 mt-1">▸</span>
                      <span>{achievement}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
