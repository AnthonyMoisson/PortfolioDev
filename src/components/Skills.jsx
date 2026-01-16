import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import {
  SiJavascript,
  SiPhp,
  SiCsharp,
  SiMysql,
  SiHtml5,
  SiCss3,
  SiWordpress,
  SiDotnet,
  SiLaravel,
  SiReact,
  SiGit,
  SiTailwindcss,
  SiVite,
} from 'react-icons/si'

const Skills = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  const skillCategories = [
    {
      title: 'Maîtrise',
      skills: [
        { name: 'PHP', icon: SiPhp, level: 85 },
        { name: 'C#', icon: SiCsharp, level: 80 },
        { name: 'SQL', icon: SiMysql, level: 85 },
        { name: 'HTML / CSS / JavaScript', icon: SiHtml5, level: 90 },
        { name: 'WordPress', icon: SiWordpress, level: 90 },
        { name: 'Divi', icon: SiWordpress, level: 90 },
      ],
    },
    {
      title: 'Frameworks & Technologies',
      skills: [
        { name: '.NET Core', icon: SiDotnet, level: 75 },
        { name: 'Laravel', icon: SiLaravel, level: 50 },
        { name: 'React', icon: SiReact, level: 50 },
        { name: 'React Native', icon: SiReact, level: 50 },
      ],
    },
    {
      title: 'Outils & Environnements',
      skills: [
        { name: 'Visual Studio', icon: SiCsharp, level: 85 },
        { name: 'Git', icon: SiGit, level: 80 },
        { name: 'Tailwind CSS', icon: SiTailwindcss, level: 85 },
        { name: 'Vite', icon: SiVite, level: 80 },
      ],
    },
  ]

  return (
    <section id="skills" ref={ref} className="section-padding bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-6"
            animate={inView ? {
              scale: [1, 1.02, 1],
            } : {}}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3,
            }}
          >
            <span className="text-gradient font-mono relative inline-block">
              const stack = {'{'}
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="inline-block ml-1"
              >
                |
              </motion.span>
            </span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Une maîtrise approfondie des technologies modernes pour créer des
            applications performantes et scalables.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 relative overflow-hidden group hover:shadow-2xl hover:shadow-emerald-500/10 transition-shadow duration-300"
            >
              {/* Gradient background effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/0 group-hover:from-emerald-500/5 group-hover:via-emerald-500/0 group-hover:to-emerald-500/5 transition-all duration-500" />
              
              {/* Code decoration with animation */}
              <motion.div 
                className="absolute top-2 right-2 opacity-10 font-mono text-xs text-emerald-primary"
                animate={inView ? { 
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.1, 1]
                } : {}}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 2,
                  delay: categoryIndex * 0.3
                }}
              >
                {'{ }'}
              </motion.div>
              
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white font-mono relative z-10">
                {category.title}
              </h3>
              <div className="space-y-4 relative z-10">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{
                      duration: 0.5,
                      delay: categoryIndex * 0.1 + skillIndex * 0.05,
                    }}
                    whileHover={{ 
                      x: 8,
                      transition: { duration: 0.2 }
                    }}
                    className="flex items-center gap-3 cursor-default group/item"
                  >
                    <motion.div
                      whileHover={{ 
                        scale: 1.3,
                        rotate: [0, -10, 10, -10, 0],
                      }}
                      transition={{ 
                        duration: 0.5,
                        type: "spring",
                        stiffness: 300
                      }}
                      className="relative"
                    >
                      {/* Glow effect on hover */}
                      <div className="absolute inset-0 bg-emerald-500 rounded-full blur-md opacity-0 group-hover/item:opacity-50 transition-opacity duration-300" />
                      <skill.icon className="w-6 h-6 text-emerald-primary relative z-10 transition-colors duration-300 group-hover/item:text-emerald-400" />
                    </motion.div>
                    <motion.span 
                      className="font-semibold text-gray-900 dark:text-white font-mono text-sm transition-colors duration-300 group-hover/item:text-emerald-500 dark:group-hover/item:text-emerald-400"
                      whileHover={{ scale: 1.05 }}
                    >
                      {skill.name}
                    </motion.span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
