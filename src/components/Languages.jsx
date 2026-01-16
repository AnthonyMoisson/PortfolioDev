import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'

const Languages = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  const languages = [
    {
      name: 'Français',
      flag: '🇫🇷',
      level: 100,
      levelText: 'Langue maternelle',
    },
    {
      name: 'Néerlandais',
      flag: '🇳🇱',
      level: 85,
      levelText: 'Très bon',
    },
    {
      name: 'Anglais',
      flag: '🇬🇧',
      level: 40,
      levelText: 'Notions',
    },
  ]

  const getLevelColor = (level) => {
    if (level >= 90) return 'from-emerald-primary to-emerald-dark'
    if (level >= 70) return 'from-blue-500 to-blue-600'
    if (level >= 50) return 'from-yellow-500 to-yellow-600'
    return 'from-gray-400 to-gray-500'
  }

  return (
    <section id="languages" ref={ref} className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient font-mono">languages: []</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Une communication internationale facilitée par la maîtrise de
            plusieurs langues.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {languages.map((language, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 card-hover text-center"
            >
              <div className="text-5xl mb-4">{language.flag}</div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                {language.name}
              </h3>
              <div className="mb-4">
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${language.level}%` } : { width: 0 }}
                    transition={{
                      duration: 1,
                      delay: index * 0.1 + 0.2,
                      ease: 'easeOut',
                    }}
                    className={`bg-gradient-to-r ${getLevelColor(
                      language.level
                    )} h-3 rounded-full`}
                  />
                </div>
                <span className="text-sm font-semibold text-emerald-primary">
                  {language.levelText}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Languages
