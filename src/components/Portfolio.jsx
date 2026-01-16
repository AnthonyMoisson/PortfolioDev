import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { FiExternalLink } from 'react-icons/fi'
import {
  SiPhp,
  SiMysql,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiLaravel,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiVite,
} from 'react-icons/si'

const Portfolio = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const projects = [
    {
      title: 'AllSportConnect',
      badge: 'TFE',
      badgeColor: 'bg-blue-500',
      description:
        'Application web sportive connectée permettant de centraliser et gérer des activités sportives. Application complète avec logique backend, gestion des données et interaction utilisateur.',
      stack: [SiPhp, SiMysql, SiHtml5, SiCss3, SiJavascript],
      stackNames: ['PHP', 'SQL', 'HTML', 'CSS', 'JavaScript'],
      image: '/api/placeholder/600/400',
      liveUrl: '#',
      codeUrl: '#',
    },
    {
      title: 'Invoxia',
      badge: 'WIP',
      badgeColor: 'bg-orange-500',
      description:
        'Plateforme de gestion de devis et factures moderne. Backend Laravel 11 avec API RESTful, frontend React 18 + TypeScript. Dashboard avec statistiques, cycle complet devis → facture, authentification sécurisée et export PDF professionnel.',
      stack: [SiLaravel, SiReact, SiTypescript, SiTailwindcss, SiVite],
      stackNames: ['Laravel 11', 'React 18', 'TypeScript', 'TailwindCSS', 'Vite'],
      image: '/api/placeholder/600/400',
      liveUrl: null,
      codeUrl: '#',
    },
  ]

  return (
    <section id="portfolio" ref={ref} className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient font-mono">portfolio.map()</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Découvrez mes projets récents qui illustrent mes compétences et ma
            passion pour le développement.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 card-hover group"
            >
              {/* Project Image - Code Style */}
              <div className="relative h-64 bg-gray-900 dark:bg-black overflow-hidden code-terminal">
                <div className="absolute inset-0 p-4 font-mono text-xs text-emerald-primary opacity-30">
                  <div className="code-line">
                    <span className="code-comment">// {project.title}</span>
                  </div>
                  <div className="code-line mt-2">
                    <span className="code-keyword">const</span> project = {'{'}
                  </div>
                  <div className="code-line ml-4">
                    <span className="code-string">status</span>: <span className="code-string">'{project.badge}'</span>,
                  </div>
                  <div className="code-line ml-4">
                    <span className="code-string">stack</span>: [{project.stackNames.map((s, i) => 
                    <span key={i}><span className="code-string">'{s}'</span>{i < project.stackNames.length - 1 ? ', ' : ''}</span>
                  )}]
                  </div>
                  <div className="code-line">{'}'};</div>
                </div>
                <div className="absolute top-4 right-4">
                  <span
                    className={`${project.badgeColor} text-white px-3 py-1 rounded font-mono text-xs font-semibold`}
                  >
                    {project.badge}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white font-mono">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {project.description}
                </p>

                {/* Stack Icons */}
                <div className="flex items-center gap-4 mb-6">
                  {project.stack.map((Icon, iconIndex) => (
                    <div
                      key={iconIndex}
                      className="flex flex-col items-center gap-1"
                    >
                      <Icon className="w-6 h-6 text-emerald-primary" />
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {project.stackNames[iconIndex]}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-4">
                  {project.liveUrl && (
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-emerald-primary hover:bg-emerald-dark text-white rounded-lg font-semibold transition-colors"
                    >
                      <FiExternalLink className="w-4 h-4" />
                      Voir le projet
                    </motion.a>
                  )}
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-lg font-semibold transition-colors"
                  >
                    Screenshot
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio
