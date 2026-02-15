import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

const CategoryShowcase = () => {
  const categories = [
    {
      id: 1,
      name: 'Face Makeup',
      image: 'https://images.unsplash.com/photo-1596703263926-eb0762ee17e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      count: '124 products',
      color: 'from-amber-200/80 to-rose-200/80'
    },
    {
      id: 2,
      name: 'Eye Makeup',
      image: 'https://images.unsplash.com/photo-1631214524020-3c1d9e5ef268?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      count: '89 products',
      color: 'from-purple-200/80 to-pink-200/80'
    },
    {
      id: 3,
      name: 'Lip Products',
      image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      count: '67 products',
      color: 'from-red-200/80 to-orange-200/80'
    },
    {
      id: 4,
      name: 'Skincare',
      image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      count: '156 products',
      color: 'from-green-200/80 to-teal-200/80'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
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
            Shop by Category
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 dark:text-white mb-4">
            Explore Collections
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Find exactly what you need with our curated categories, 
            designed to make your beauty shopping experience effortless.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {categories.map((category) => (
            <motion.div
              key={category.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group relative h-80 rounded-2xl overflow-hidden premium-card cursor-pointer"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${category.color} mix-blend-multiply`} />
              </div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/60 via-transparent to-transparent">
                <h3 className="text-2xl font-display font-bold text-white mb-1">
                  {category.name}
                </h3>
                <p className="text-white/80 text-sm mb-3">
                  {category.count}
                </p>
                <Link
                  to={`/catalog?category=${category.name.toLowerCase().replace(' ', '-')}`}
                  className="inline-flex items-center text-white font-medium group-hover:text-primary-200 transition-colors"
                >
                  <span>Shop Now</span>
                  <FiArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>

              {/* Decorative Element */}
              <div className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-lg">→</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Categories Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link
            to="/catalog"
            className="inline-flex items-center text-primary-600 dark:text-primary-400 
                     hover:text-primary-700 dark:hover:text-primary-300 font-medium 
                     transition-colors group"
          >
            View All Categories
            <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default CategoryShowcase