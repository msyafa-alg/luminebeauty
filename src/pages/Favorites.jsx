import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useWishlist } from '../context/WishlistContext'
import ProductCard from '../components/catalog/ProductCard'
import EmptyState from '../components/common/EmptyState'

const Favorites = () => {
  const { wishlist } = useWishlist()

  return (
    <>
      <Helmet>
        <title>My Favorites - Lumine Beauty</title>
        <meta name="description" content="View and manage your favorite beauty products." />
      </Helmet>

      <div className="pt-20 min-h-screen bg-white dark:bg-dark-bg">
        <div className="container mx-auto px-4 md:px-6 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-display font-bold 
                         text-gray-900 dark:text-white mb-2">
              My Favorites
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
            </p>
          </motion.div>

          {/* Favorites Grid */}
          {wishlist.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {wishlist.map(product => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <EmptyState
              title="Your wishlist is empty"
              message="Start adding your favorite beauty products to see them here."
              action={true}
              actionText="Explore Products"
              actionLink="/catalog"
            />
          )}
        </div>
      </div>
    </>
  )
}

export default Favorites