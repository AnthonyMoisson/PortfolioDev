import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { FiMail, FiMapPin } from 'react-icons/fi'
import { FaLinkedin } from 'react-icons/fa'

const Contact = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  return (
    <section id="contact" ref={ref} className="section-padding bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient font-mono">contact()</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-4">
            Prêt à intégrer votre équipe.
          </p>
        </motion.div>

        {/* Contact Info - Centré */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto space-y-8"
        >
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
            <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white text-center">
              Informations de contact
            </h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-emerald-primary/10 flex items-center justify-center flex-shrink-0">
                  <FiMail className="w-6 h-6 text-emerald-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                    Email
                  </h4>
                  <a
                    href="mailto:ap4.sas@outlook.com"
                    className="text-gray-600 dark:text-gray-400 hover:text-emerald-primary transition-colors"
                  >
                    ap4.sas@outlook.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-emerald-primary/10 flex items-center justify-center flex-shrink-0">
                  <FiMapPin className="w-6 h-6 text-emerald-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                    Localisation
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    1480 - Tubize
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                    Mobilité : Europe
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
              Réseaux sociaux
            </h4>
            <div className="flex items-center justify-center gap-4">
              <motion.a
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.9 }}
                href="https://www.linkedin.com/in/anthony-moisson-73091b336/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-emerald-primary hover:text-white transition-colors"
              >
                <FaLinkedin className="w-6 h-6" />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
