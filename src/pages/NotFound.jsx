import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FiHome, FiArrowLeft } from 'react-icons/fi'
import Button from '../components/common/Button'

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>Page Not Found - Lumine Beauty</title>
      </Helmet>

      <div className="min-h-screen bg-white dark:bg-dark-bg flex items-center justify-center px-4">
        <div className="text-center max-w-2xl">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              type: "spring",
              stiffness: 260,
              damping: 20 
            }}
            className="mb-8"
          >
            <span className="text-9xl font-display font-bold text-gradient">404</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h1 className="text-3xl md:text-4xl font-display font-bold 
                         text-gray-900 dark:text-white mb-4">
              Page Not Found
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
              Oops! The page you're looking for seems to have vanished 
              into thin air. Let's get you back on track.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/">
                <Button size="lg" variant="primary" icon={<FiHome />}>
                  Back to Home
                </Button>
              </Link>
              <Link to="/catalog">
                <Button size="lg" variant="outline" icon={<FiArrowLeft />}>
                  Browse Products
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Decorative Elements */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-16 grid grid-cols-3 gap-4 max-w-md mx-auto"
          >
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="aspect-square rounded-lg bg-gradient-to-br 
                         from-primary-100 to-accent-nude 
                         dark:from-primary-900/20 dark:to-dark-card"
              />
            ))}
          </motion.div>
        </div>
      </div>
    </>
  )
}

export default NotFound