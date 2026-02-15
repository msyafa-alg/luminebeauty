import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FiHeart, FiShoppingBag, FiShare2, FiChevronLeft } from 'react-icons/fi'
import { useWishlist } from '../context/WishlistContext'
import { useProducts } from '../context/ProductContext'
import { fetchProductById } from '../services/api'
import Button from '../components/common/Button'
import Rating from '../components/common/Rating'
import Badge from '../components/common/Badge'
import SkeletonLoader from '../components/common/SkeletonLoader'
import ErrorState from '../components/common/ErrorState'
import ProductCard from '../components/catalog/ProductCard'

const ProductDetail = () => {
  const { id } = useParams()
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist()
  const { products } = useProducts()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedImage, setSelectedImage] = useState(0)

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchProductById(id)
        setProduct(data)
      } catch (err) {
        setError('Failed to load product details')
      } finally {
        setLoading(false)
      }
    }

    loadProduct()
    window.scrollTo(0, 0)
  }, [id])

  const handleWishlistToggle = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  const relatedProducts = products
    .filter(p => 
      p.id !== product?.id && 
      (p.brand === product?.brand || p.product_type === product?.product_type)
    )
    .slice(0, 4)

  if (loading) {
    return (
      <div className="pt-20 min-h-screen bg-white dark:bg-dark-bg">
        <div className="container mx-auto px-4 md:px-6 py-8">
          <SkeletonLoader type="detail" />
        </div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="pt-20 min-h-screen bg-white dark:bg-dark-bg">
        <div className="container mx-auto px-4 md:px-6 py-8">
          <ErrorState message={error || 'Product not found'} />
        </div>
      </div>
    )
  }

  const images = product.image_link ? [product.image_link] : 
                 product.product_colors?.map(c => c.image) || 
                 ['https://via.placeholder.com/600']

  return (
    <>
      <Helmet>
        <title>{product.name} - Lumine Beauty</title>
        <meta name="description" content={product.description?.substring(0, 160)} />
      </Helmet>

      <div className="pt-20 min-h-screen bg-white dark:bg-dark-bg">
        <div className="container mx-auto px-4 md:px-6 py-8">
          {/* Back Button */}
          <Link
            to="/catalog"
            className="inline-flex items-center text-gray-600 dark:text-gray-400 
                     hover:text-primary-600 dark:hover:text-primary-400 mb-6 
                     transition-colors group"
          >
            <FiChevronLeft className="mr-1 group-hover:-translate-x-1 transition-transform" />
            Back to Catalog
          </Link>

          {/* Product Main Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="premium-card p-4 aspect-square flex items-center justify-center">
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="max-w-full max-h-full object-contain"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/600'
                  }}
                />
              </div>
              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-20 h-20 rounded-lg border-2 overflow-hidden flex-shrink-0
                               transition-all duration-300 ${
                        selectedImage === index
                          ? 'border-primary-600 shadow-lg'
                          : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Brand and Category */}
              <div className="space-y-2">
                <Link
                  to={`/brand/${product.brand}`}
                  className="text-primary-600 dark:text-primary-400 font-medium 
                           hover:underline"
                >
                  {product.brand}
                </Link>
                <h1 className="text-3xl md:text-4xl font-display font-bold 
                             text-gray-900 dark:text-white">
                  {product.name}
                </h1>
                <div className="flex items-center space-x-4">
                  <Rating value={product.rating || 4.5} />
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {product.product_type}
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="text-3xl font-display font-bold text-primary-600 
                            dark:text-primary-400">
                ${parseFloat(product.price).toFixed(2)}
              </div>

              {/* Tags */}
              {product.tag_list?.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {product.tag_list.map(tag => (
                    <Badge key={tag} type="tag" label={tag} />
                  ))}
                </div>
              )}

              {/* Description */}
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {product.description || 'No description available.'}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  size="lg"
                  variant="primary"
                  icon={<FiShoppingBag />}
                  fullWidth
                >
                  Add to Cart
                </Button>
                <Button
                  size="lg"
                  variant={isInWishlist(product.id) ? 'secondary' : 'outline'}
                  icon={<FiHeart className={isInWishlist(product.id) ? 'fill-current' : ''} />}
                  onClick={handleWishlistToggle}
                  fullWidth
                >
                  {isInWishlist(product.id) ? 'Saved' : 'Save to Wishlist'}
                </Button>
                <Button
                  size="lg"
                  variant="ghost"
                  icon={<FiShare2 />}
                  onClick={() => {
                    navigator.share?.({
                      title: product.name,
                      text: product.description,
                      url: window.location.href
                    })
                  }}
                >
                  Share
                </Button>
              </div>

              {/* Product Details */}
              <div className="border-t border-gray-200 dark:border-gray-800 pt-6">
                <h3 className="font-display font-semibold text-lg mb-4">
                  Product Details
                </h3>
                <dl className="grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-sm text-gray-500 dark:text-gray-400">Brand</dt>
                    <dd className="font-medium">{product.brand}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-500 dark:text-gray-400">Category</dt>
                    <dd className="font-medium capitalize">{product.product_type}</dd>
                  </div>
                  {product.product_colors?.length > 0 && (
                    <div>
                      <dt className="text-sm text-gray-500 dark:text-gray-400">Colors</dt>
                      <dd className="font-medium">{product.product_colors.length} options</dd>
                    </div>
                  )}
                </dl>
              </div>
            </motion.div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="border-t border-gray-200 dark:border-gray-800 pt-16">
              <h2 className="text-2xl font-display font-bold text-gray-900 
                           dark:text-white mb-8">
                You May Also Like
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  )
}

export default ProductDetail