import { motion } from 'framer-motion'
import { FiDownload, FiArrowDown } from 'react-icons/fi'
import { FaLinkedin } from 'react-icons/fa'

const Hero = () => {
  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden section-padding pt-32"
    >
      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Code Background Effect */}
        <div className="absolute inset-0 overflow-hidden opacity-5 pointer-events-none">
          <div className="code-background font-mono text-xs p-8">
            {`const developer = {
  name: 'Anthony',
  role: 'Full-Stack Developer',
  status: 'available',
  skills: ['PHP', 'React', 'Laravel', 'C#'],
  location: 'Belgium'
};

function buildPortfolio() {
  return createAmazingProjects();
}`}
          </div>
        </div>

        {/* Layout avec photo et contenu */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Photo de profil */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-shrink-0"
          >
            <div className="relative">
              {/* Status Badge - Style Terminal - Au-dessus de la photo */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex justify-center mb-4"
              >
                <div className="code-terminal flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-primary rounded-full animate-pulse" />
                  <span className="text-sm font-mono font-medium text-emerald-primary">
                    $ status: <span className="text-emerald-light">available</span>
                  </span>
                </div>
              </motion.div>

              {/* Cercle décoratif animé */}
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-primary to-emerald-dark rounded-full blur-2xl opacity-20 animate-pulse" />
              
              {/* Photo */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-emerald-primary/30 shadow-2xl">
                <img
                  src="/assets/profil.png"
                  alt="Anthony Moisson - Développeur Full-Stack"
                  className="w-full h-full object-cover"
                  style={{ 
                    objectPosition: 'center 0%',
                    transform: 'scale(1.00)'
                  }}
                  onError={(e) => {
                    // Fallback si l'image n'existe pas
                    e.target.style.display = 'none'
                    e.target.parentElement.innerHTML = `
                      <div class="w-full h-full bg-gradient-to-br from-emerald-primary/20 to-emerald-dark/20 flex items-center justify-center">
                        <div class="text-6xl">👤</div>
                      </div>
                    `
                  }}
                />
              </div>
              
              {/* Badge de statut sur la photo */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="absolute -bottom-2 -right-2 bg-emerald-primary text-white rounded-full px-4 py-2 shadow-lg border-4 border-white dark:border-gray-900"
              >
                <span className="text-sm font-bold">💻</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Contenu texte */}
          <div className="flex-1 text-center lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              <span className="text-gray-900 dark:text-white font-mono">
                &lt;Anthony /&gt;
              </span>
              <br />
              <span className="text-gradient">Développeur Full-Stack</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto lg:mx-0 mb-12 leading-relaxed"
            >
              Développeur junior en reconversion, avec une forte motivation, une progression rapide et une approche orientée solutions concrètes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-16"
            >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('#portfolio')}
            className="px-8 py-4 bg-emerald-primary hover:bg-emerald-dark text-white rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
          >
            Voir mes projets
            <FiArrowDown className="w-5 h-5" />
          </motion.button>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/assets/cv.pdf"
            download
            className="px-8 py-4 bg-transparent border-2 border-emerald-primary text-emerald-primary hover:bg-emerald-primary hover:text-white rounded-lg font-semibold text-lg transition-all duration-300 flex items-center gap-2"
          >
            <FiDownload className="w-5 h-5" />
            Télécharger CV
          </motion.a>
        </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex items-center justify-center lg:justify-start gap-6"
            >
              <motion.a
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                href="https://www.linkedin.com/in/anthony-moisson-73091b336/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-emerald-primary hover:text-white transition-colors"
              >
                <FaLinkedin className="w-6 h-6" />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="cursor-pointer"
          onClick={() => scrollToSection('#stats')}
        >
          <FiArrowDown className="w-6 h-6 text-emerald-primary" />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
