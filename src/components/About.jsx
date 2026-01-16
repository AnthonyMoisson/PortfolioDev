import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { FiGlobe, FiBook, FiTrendingUp } from 'react-icons/fi'

const About = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  const strengths = [
    {
      icon: FiTrendingUp,
      title: 'Adaptable',
      description:
        'Capacité à comprendre les besoins métier et à les traduire en fonctionnalités techniques concrètes.',
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
    },
    {
      icon: FiBook,
      title: 'Logique & Curieux',
      description:
        'Approche structurée et méthodique, avec une soif d\'apprendre et de progresser rapidement.',
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      icon: FiGlobe,
      title: 'Autonome & Rigoureux',
      description:
        'Développement complet d\'applications web de A à Z, de l\'analyse aux tests, avec une grande rigueur.',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
  ]

  return (
    <section id="about" ref={ref} className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient font-mono">&lt;About /&gt;</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed mb-8">
            Je m'appelle Anthony, j'ai 28 ans et je suis développeur junior. Je suis en reconversion vers le développement logiciel, avec une forte motivation, une progression rapide et une approche orientée solutions concrètes.
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed mb-8">
            J'ai participé activement à plusieurs projets de développement, de l'analyse à la programmation jusqu'aux tests. Je suis le développeur de la plateforme AllSportConnect, démontrant mon autonomie, ma rigueur et ma compréhension d'une application web complète.
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Je suis adaptable, logique, curieux, et capable de comprendre les besoins métier pour les traduire en fonctionnalités techniques.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {strengths.map((strength, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={
                inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
              }
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 card-hover border border-gray-200 dark:border-gray-700 relative overflow-hidden"
            >
              {/* Code decoration */}
              <div className="absolute top-2 right-2 opacity-5 font-mono text-2xl text-emerald-primary">
                {'{ }'}
              </div>
              <div
                className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${strength.bgColor} mb-6`}
              >
                <strength.icon className={`w-8 h-8 ${strength.color}`} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white font-mono">
                {strength.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {strength.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
