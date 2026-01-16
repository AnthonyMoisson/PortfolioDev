import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { FiBook, FiCode, FiGitBranch } from 'react-icons/fi'

const Stats = () => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  })

  const stats = [
    {
      icon: FiBook,
      value: 3,
      label: "Années d'études IT",
      suffix: '+',
    },
    {
      icon: FiCode,
      value: 2,
      label: 'Projets majeurs',
      suffix: '+',
    },
    {
      icon: FiGitBranch,
      value: 100,
      label: 'Commits GitHub',
      suffix: '+',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section
      id="stats"
      ref={ref}
      className="section-padding bg-gray-50 dark:bg-gray-800/50"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 card-hover border border-gray-200 dark:border-gray-700 text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-primary/10 dark:bg-emerald-primary/20 mb-6">
                <stat.icon className="w-8 h-8 text-emerald-primary" />
              </div>
              <motion.div
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : { scale: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.3 + index * 0.2,
                  type: 'spring',
                }}
                className="text-5xl font-bold text-gradient mb-2"
              >
                {stat.value}
                {stat.suffix}
              </motion.div>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Stats
