import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FiArrowLeft } from 'react-icons/fi'
import { useProducts } from '../context/ProductContext'
import ProductGrid from '../components/catalog/ProductGrid'
import SkeletonLoader from '../components/common/SkeletonLoader'
import ErrorState from '../components/common/ErrorState'

const BrandProducts = () => {
  const { brandName } = useParams()
  const { products, loading, error, loadProducts, setFilters } = useProducts()
  const [brandProducts, setBrandProducts] = useState([])

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  useEffect(() => {
    if (products.length > 0) {
      const filtered = products.filter(p => 
        p.brand?.toLowerCase() === decodeURIComponent(brandName).toLowerCase()
      )
      setBrandProducts(filtered)
      
      // Set filter for this brand
      setFilters(prev => ({ ...prev, brand: decodeURIComponent(brandName) }))
    }
  }, [products, brandName, setFilters])

  const decodedBrandName = decodeURIComponent(brandName)

  if (loading) {
    return (
      <div className="pt-20 min-h-screen bg-white dark:bg-dark-bg">
        <div className="container mx-auto px-4 md:px-6 py-8">
          <SkeletonLoader count={8} />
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
        <title>{decodedBrandName} Products - Lumine Beauty</title>
        <meta name="description" content={`Explore ${decodedBrandName} products available at Lumine Beauty.`} />
      </Helmet>

      <div className="pt-20 min-h-screen bg-white dark:bg-dark-bg">
        <div className="container mx-auto px-4 md:px-6 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Link
              to="/brands"
              className="inline-flex items-center text-gray-600 dark:text-gray-400 
                       hover:text-primary-600 dark:hover:text-primary-400 mb-4 
                       transition-colors group"
            >
              <FiArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Brands
            </Link>
            
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br 
                            from-primary-100 to-accent-nude 
                            dark:from-primary-900/30 dark:to-dark-card 
                            flex items-center justify-center">
                <span className="text-3xl font-display font-bold 
                               text-primary-600 dark:text-primary-400">
                  {decodedBrandName.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-display font-bold 
                             text-gray-900 dark:text-white mb-2">
                  {decodedBrandName}
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  {brandProducts.length} products available
                </p>
              </div>
            </div>
          </motion.div>

          {/* Products Grid */}
          <ProductGrid 
            products={brandProducts}
            loading={loading}
            error={error}
          />
        </div>
      </div>
    </>
  )
}

export default BrandProducts