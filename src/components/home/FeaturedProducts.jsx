import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useProducts } from '../../context/ProductContext'
import ProductCard from '../catalog/ProductCard'
import SkeletonLoader from '../common/SkeletonLoader'
import Button from '../common/Button'
import { FiArrowRight } from 'react-icons/fi'

const FeaturedProducts = () => {
  const { products, loading } = useProducts()
  const [featured, setFeatured] = useState([])

  useEffect(() => {
    if (products.length > 0) {
      // Get random products for featured section
      const shuffled = [...products].sort(() => 0.5 - Math.random())
      setFeatured(shuffled.slice(0, 4))
    }
  }, [products])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  }

  return (
    <section className="py-20 bg-white dark:bg-dark-bg">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary-600 dark:text-primary-400 text-sm tracking-wider uppercase mb-2 block">
            Curated Selection
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 dark:text-white mb-4">
            Featured Products
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Discover our hand-picked selection of premium beauty essentials, 
            carefully chosen for their exceptional quality and results.
          </p>
        </motion.div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <SkeletonLoader type="card" count={4} />
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {featured.map((product) => (
              <motion.div key={product.id} variants={itemVariants}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link to="/catalog">
            <Button variant="outline" icon={<FiArrowRight />}>
              View All Products
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturedProducts