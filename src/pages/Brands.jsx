import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { fetchBrands } from '../services/api'
import SkeletonLoader from '../components/common/SkeletonLoader'
import ErrorState from '../components/common/ErrorState'
import { FiArrowRight } from 'react-icons/fi'

const Brands = () => {
  const [brands, setBrands] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadBrands = async () => {
      try {
        const data = await fetchBrands()
        setBrands(data)
      } catch (err) {
        setError('Failed to load brands')
      } finally {
        setLoading(false)
      }
    }
    loadBrands()
  }, [])

  if (loading) {
    return (
      <div className="pt-20 min-h-screen bg-white dark:bg-dark-bg">
        <div className="container mx-auto px-4 md:px-6 py-8">
          <SkeletonLoader count={12} />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="pt-20 min-h-screen bg-white dark:bg-dark-bg">
        <div className="container mx-auto px-4 md:px-6 py-8">
          <ErrorState message={error} />
        </div>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>Brands - Lumine Beauty</title>
        <meta name="description" content="Explore premium beauty brands available at Lumine Beauty. Discover luxury makeup and skincare from top brands." />
      </Helmet>

      <div className="pt-20 min-h-screen bg-white dark:bg-dark-bg">
        <div className="container mx-auto px-4 md:px-6 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-4xl font-display font-bold 
                         text-gray-900 dark:text-white mb-4">
              Our Brands
            </h1>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Discover {brands.length} premium beauty brands, each carefully 
              curated for quality and excellence.
            </p>
          </motion.div>

          {/* Brands Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.05 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {brands.map((brand, index) => (
              <motion.div
                key={brand}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.02 }}
              >
                <Link
                  to={`/brand/${brand}`}
                  className="block premium-card p-6 group hover:shadow-xl 
                           transition-all duration-300"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br 
                                  from-primary-100 to-accent-nude 
                                  dark:from-primary-900/30 dark:to-dark-card 
                                  flex items-center justify-center">
                      <span className="text-2xl font-display font-bold 
                                     text-primary-600 dark:text-primary-400">
                        {brand.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display font-semibold text-lg 
                                   text-gray-900 dark:text-white 
                                   group-hover:text-primary-600 
                                   dark:group-hover:text-primary-400 
                                   transition-colors">
                        {brand}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        View Products
                      </p>
                    </div>
                    <FiArrowRight className="text-gray-400 group-hover:text-primary-600 
                                           group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  )
}

export default Brands