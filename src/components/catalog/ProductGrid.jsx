import { motion, AnimatePresence } from 'framer-motion'
import ProductCard from './ProductCard'
import SkeletonLoader from '../common/SkeletonLoader'
import ErrorState from '../common/ErrorState'
import EmptyState from '../common/EmptyState'
import { FiLoader } from 'react-icons/fi'

const ProductGrid = ({ 
  products, 
  loading, 
  error, 
  hasMore, 
  loadingMore 
}) => {
  // Loading state
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <SkeletonLoader type="card" count={8} />
      </div>
    )
  }

  // Error state
  if (error) {
    return <ErrorState message={error} />
  }

  // Empty state
  if (!products || products.length === 0) {
    return (
      <EmptyState 
        title="No products found"
        message="We couldn't find any products matching your criteria. Try adjusting your filters."
        action={true}
        actionText="Clear Filters"
        actionLink="/catalog"
      />
    )
  }

  // Grid variants for animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  }

  return (
    <div className="space-y-8">
      {/* Product Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Showing <span className="font-medium text-primary-600 dark:text-primary-400">
            {products.length}
          </span> products
        </p>
      </div>

      {/* Products Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <AnimatePresence>
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              layout
              exit={{ opacity: 0, scale: 0.8 }}
              className="h-full"
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Loading More Indicator */}
      {loadingMore && (
        <div className="flex justify-center py-8">
          <div className="flex items-center space-x-2 text-primary-600 dark:text-primary-400">
            <FiLoader className="w-5 h-5 animate-spin" />
            <span>Loading more products...</span>
          </div>
        </div>
      )}

      {/* End of Products Message */}
      {!hasMore && products.length > 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500 dark:text-gray-400">
            You've reached the end of the catalog
          </p>
        </div>
      )}
    </div>
  )
}

export default ProductGrid