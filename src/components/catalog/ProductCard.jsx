import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiHeart, FiShoppingBag } from 'react-icons/fi'
import { useWishlist } from '../../context/WishlistContext'
import Rating from '../common/Rating'

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [imageError, setImageError] = useState(false)
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist()

  const handleWishlistClick = (e) => {
    e.preventDefault()
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  const productImage = product.image_link || 
                      product.api_featured_image ||
                      'https://via.placeholder.com/300x300?text=No+Image'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      whileHover={{ y: -5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="premium-card group relative"
    >
      <Link to={`/product/${product.id}`}>
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-gray-50 
                      dark:bg-dark-card">
          <img
            src={imageError ? 'https://via.placeholder.com/300x300?text=No+Image' : productImage}
            alt={product.name}
            className="w-full h-full object-contain p-4 transition-transform 
                     duration-500 group-hover:scale-110"
            onError={() => setImageError(true)}
          />
          
          {/* Quick Actions */}
          <div className="absolute top-3 right-3 flex flex-col space-y-2">
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 20 }}
              transition={{ duration: 0.2 }}
              onClick={handleWishlistClick}
              className="w-8 h-8 bg-white dark:bg-dark-card rounded-full 
                       shadow-md flex items-center justify-center
                       hover:bg-primary-50 dark:hover:bg-primary-900/20
                       transition-colors"
            >
              <FiHeart 
                className={`w-4 h-4 transition-colors ${
                  isInWishlist(product.id) 
                    ? 'fill-primary-600 text-primary-600' 
                    : 'text-gray-600 dark:text-gray-400'
                }`} 
              />
            </motion.button>
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 20 }}
              transition={{ duration: 0.2, delay: 0.05 }}
              className="w-8 h-8 bg-white dark:bg-dark-card rounded-full 
                       shadow-md flex items-center justify-center
                       hover:bg-primary-50 dark:hover:bg-primary-900/20
                       transition-colors"
            >
              <FiShoppingBag className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </motion.button>
          </div>

          {/* Brand Badge */}
          {product.brand && (
            <div className="absolute bottom-3 left-3">
              <span className="px-2 py-1 bg-white/90 dark:bg-dark-card/90 
                             backdrop-blur-sm text-xs font-medium rounded
                             text-gray-700 dark:text-gray-300">
                {product.brand}
              </span>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4">
          <h3 className="font-display font-medium text-gray-900 dark:text-white 
                       line-clamp-2 mb-1 group-hover:text-primary-600 
                       dark:group-hover:text-primary-400 transition-colors">
            {product.name}
          </h3>
          
          <div className="flex items-center justify-between mb-2">
            <Rating value={product.rating || 4.5} size="sm" />
            <span className="text-xs text-gray-500 dark:text-gray-400 capitalize">
              {product.product_type}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-lg font-display font-semibold text-primary-600 
                           dark:text-primary-400">
              ${parseFloat(product.price).toFixed(2)}
            </span>
            {product.price_sign && (
              <span className="text-xs text-gray-500">{product.price_sign}</span>
            )}
          </div>

          {/* Tags */}
          {product.tag_list?.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {product.tag_list.slice(0, 2).map(tag => (
                <span
                  key={tag}
                  className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 
                           text-xs rounded-full text-gray-600 dark:text-gray-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  )
}

export default ProductCard