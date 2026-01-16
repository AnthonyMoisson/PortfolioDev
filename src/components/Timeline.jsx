import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { FiBook, FiAward, FiBriefcase, FiStar } from 'react-icons/fi'

const Timeline = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const timelineItems = [
    {
      type: 'formation',
      icon: FiBook,
      title: 'IPAM C – Écaussinnes',
      subtitle: 'Bac +3 – Computer / Information Technology Administration & Management',
      period: '2022 – 2025',
      description:
        'Formation spécialisée en développement logiciel et gestion de projets informatiques. Réorientation professionnelle motivée par un fort intérêt pour la programmation et l\'architecture applicative.',
      highlight: true,
    },
    {
      type: 'experience',
      icon: FiBriefcase,
      title: 'Van Mieghem Logistics – Stage',
      subtitle: 'Analyste commercial / Data',
      period: 'Mai 2025 – Juillet 2025',
      description:
        'Prise en main du logiciel Qlik Sense, création de tableaux de bord interactifs, analyse de données de performance. Manipulation de bases de données : requêtes, nettoyage et structuration des données. Compréhension des besoins métiers et restitution via des indicateurs clairs.',
    },
    {
      type: 'experience',
      icon: FiBriefcase,
      title: 'Colruyt Group – Acheteur',
      period: '2017 – 2022',
      description:
        'Gestion du réapprovisionnement des stocks, analyse de données de consommation, optimisation des commandes et respect des délais. Compétences transférables : rigueur, automatisation, gestion de flux, communication.',
    },
    {
      type: 'experience',
      icon: FiBriefcase,
      title: 'Colruyt Group – Magasinier',
      period: '2015 – 2017',
      description:
        'Gestion logistique, encadrement d\'étudiants. Organisation, responsabilité, travail structuré.',
    },
  ]

  const getIconColor = (type) => {
    switch (type) {
      case 'formation':
        return 'text-blue-500 bg-blue-500/10'
      case 'certification':
        return 'text-purple-500 bg-purple-500/10'
      case 'experience':
        return 'text-emerald-500 bg-emerald-500/10'
      default:
        return 'text-orange-500 bg-orange-500/10'
    }
  }

  return (
    <section id="timeline" ref={ref} className="section-padding bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient font-mono">timeline.forEach()</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Un parcours marqué par la reprise d'études, l'acquisition de
            compétences solides et une évolution constante.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-primary via-emerald-dark to-emerald-primary opacity-30" />

          <div className="space-y-12">
            {timelineItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative flex items-start gap-6"
              >
                {/* Icon */}
                <div className="relative z-10 flex-shrink-0">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center ${getIconColor(
                      item.type
                    )} border-4 border-white dark:border-gray-900`}
                  >
                    <item.icon className="w-7 h-7" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pt-2">
                  <div
                    className={`bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-700 ${
                      item.highlight
                        ? 'ring-2 ring-emerald-primary/50 shadow-lg'
                        : ''
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2 flex-wrap gap-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                          {item.title}
                        </h3>
                        {item.subtitle && (
                          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            {item.subtitle}
                          </p>
                        )}
                      </div>
                      <span className="text-sm font-semibold text-emerald-primary whitespace-nowrap">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Timeline
