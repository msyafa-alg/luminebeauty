import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'  // <-- TAMBAHKAN IMPORT INI!
import { fetchBrands } from '../../services/api'
import SkeletonLoader from '../common/SkeletonLoader'

const TrendingBrands = () => {
  const [brands, setBrands] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadBrands = async () => {
      try {
        const data = await fetchBrands()
        setBrands(data.slice(0, 6)) // Get top 6 brands
      } catch (error) {
        console.error('Error loading brands:', error)
      } finally {
        setLoading(false)
      }
    }

    loadBrands()
  }, [])

  return (
    <section className="py-20 bg-primary-50/30 dark:bg-dark-card/30">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-primary-600 dark:text-primary-400 text-sm tracking-wider uppercase mb-2 block">
            Trusted Names
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 dark:text-white mb-4">
            Trending Brands
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Explore products from the world's most prestigious beauty brands, 
            all in one place.
          </p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <SkeletonLoader count={6} />
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {brands.map((brand, index) => (
              <motion.div
                key={brand}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Link
                  to={`/brand/${brand}`}
                  className="block premium-card p-6 text-center group"
                >
                  <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-gradient-to-br from-primary-100 to-accent-nude dark:from-primary-900/30 dark:to-dark-card flex items-center justify-center">
                    <span className="text-2xl font-display font-bold text-primary-600 dark:text-primary-400">
                      {brand.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <h3 className="font-display font-medium text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">
                    {brand}
                  </h3>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            to="/brands"
            className="inline-flex items-center text-primary-600 dark:text-primary-400 
                     hover:text-primary-700 dark:hover:text-primary-300 font-medium 
                     transition-colors group"
          >
            View All Brands
            <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default TrendingBrands