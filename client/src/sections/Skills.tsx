import { motion } from 'framer-motion';
import type { IconType } from 'react-icons';
import {
  SiCss,
  SiDocker,
  SiExpress,
  SiFlask,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiOpenjdk,
  SiPostman,
  SiPython,
  SiReact,
  SiTailwindcss,
} from 'react-icons/si';
import { TbApi, TbSettingsAutomation } from 'react-icons/tb';
import { VscVscode } from 'react-icons/vsc';
import { portfolioData } from '@/data/portfolio';
import { containerVariants, itemVariants } from '@/animations/variants';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const skillIconMap: Record<string, { icon: IconType; color: string }> = {
  HTML: { icon: SiHtml5, color: '#e34f26' },
  CSS: { icon: SiCss, color: '#663399' },
  JavaScript: { icon: SiJavascript, color: '#f7df1e' },
  'React.js': { icon: SiReact, color: '#61dafb' },
  'Tailwind CSS': { icon: SiTailwindcss, color: '#06b6d4' },
  Java: { icon: SiOpenjdk, color: '#f89820' },
  Python: { icon: SiPython, color: '#3776ab' },
  'Node.js': { icon: SiNodedotjs, color: '#5fa04e' },
  Express: { icon: SiExpress, color: '#ffffff' },
  Flask: { icon: SiFlask, color: '#ffffff' },
  'REST APIs': { icon: TbApi, color: '#00d9ff' },
  MySQL: { icon: SiMysql, color: '#4479a1' },
  MongoDB: { icon: SiMongodb, color: '#47a248' },
  Git: { icon: SiGit, color: '#f05032' },
  GitHub: { icon: SiGithub, color: '#ffffff' },
  Postman: { icon: SiPostman, color: '#ff6c37' },
  'VS Code': { icon: VscVscode, color: '#007acc' },
  Docker: { icon: SiDocker, color: '#2496ed' },
  'CI/CD': { icon: TbSettingsAutomation, color: '#c084fc' },
};

const Skills = () => {
  const { ref, isVisible } = useScrollAnimation();

  const skillCategories = [
    { name: 'Frontend', skills: portfolioData.skills.frontend },
    { name: 'Backend', skills: portfolioData.skills.backend },
    { name: 'Database', skills: portfolioData.skills.database },
    { name: 'Tools', skills: portfolioData.skills.tools },
  ];

  return (
    <section
      id="skills"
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
          Skills & Technologies
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              className="glass rounded-lg p-6"
              variants={itemVariants}
              whileHover={{ scale: 1.03 }}
            >
              <h3 className="text-xl font-bold text-cyan-400 mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-magenta-500 rounded-full" />
                {category.name}
              </h3>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {category.skills.map((skill, skillIndex) => {
                  const skillIcon = skillIconMap[skill.name];
                  const Icon = skillIcon.icon;

                  return (
                    <motion.div
                      key={skill.name}
                      className="min-h-24 sm:min-h-28 rounded-md border border-cyan-400/15 bg-black/25 p-3 sm:p-4 flex flex-col items-center justify-center gap-2 sm:gap-3 text-center transition-colors hover:border-cyan-400/50 hover:bg-cyan-400/10"
                      initial={{ opacity: 0, y: 20 }}
                      animate={isVisible ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                      whileHover={{ y: -4 }}
                    >
                      <Icon
                        className="h-7 w-7 sm:h-9 sm:w-9"
                        style={{
                          color: skillIcon.color,
                          filter: `drop-shadow(0 0 10px ${skillIcon.color}66)`,
                        }}
                      />
                      <span className="text-gray-300 font-mono text-xs sm:text-sm leading-tight">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-xl sm:text-2xl font-bold text-magenta-500 mb-4 sm:mb-6 text-center">
            EDUCATION
          </h3>
          <motion.div
            className="grid gap-4 sm:gap-6 max-w-4xl mx-auto"
            variants={containerVariants}
          >
            {portfolioData.education.map((education, index) => (
              <motion.div
                key={index}
                className="glass rounded-lg p-4 sm:p-6"
                variants={itemVariants}
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 217, 255, 0.5)' }}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white mb-2">
                      {education.degree}
                    </h4>
                    <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                      {education.institution}
                    </p>
                    {education.score && (
                      <p className="text-cyan-400 text-sm font-mono mt-3">
                        {education.score}
                      </p>
                    )}
                  </div>
                  <span className="text-cyan-400 font-mono text-xs sm:text-sm whitespace-nowrap border border-cyan-400/30 rounded-md px-2 sm:px-3 py-1 bg-cyan-400/10">
                    {education.duration}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
