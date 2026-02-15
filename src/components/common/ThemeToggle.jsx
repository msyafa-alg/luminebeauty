import { motion } from 'framer-motion'
import { FiSun, FiMoon } from 'react-icons/fi'
import { useTheme } from '../../context/ThemeContext'

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme()

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className="relative w-10 h-10 rounded-full bg-gray-100 dark:bg-dark-card 
                 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors
                 flex items-center justify-center overflow-hidden"
      aria-label="Toggle theme"
    >
      <motion.div
        initial={false}
        animate={{
          rotate: isDarkMode ? 0 : 180,
          opacity: isDarkMode ? 1 : 0,
          scale: isDarkMode ? 1 : 0
        }}
        transition={{ duration: 0.3 }}
        className="absolute"
      >
        <FiMoon className="w-5 h-5 text-primary-600" />
      </motion.div>
      <motion.div
        initial={false}
        animate={{
          rotate: isDarkMode ? -180 : 0,
          opacity: isDarkMode ? 0 : 1,
          scale: isDarkMode ? 0 : 1
        }}
        transition={{ duration: 0.3 }}
        className="absolute"
      >
        <FiSun className="w-5 h-5 text-accent-gold" />
      </motion.div>
    </motion.button>
  )
}

export default ThemeToggle