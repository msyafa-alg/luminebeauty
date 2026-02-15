import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import Hero from '../components/home/Hero'
import FeaturedProducts from '../components/home/FeaturedProducts'
import TrendingBrands from '../components/home/TrendingBrands'
import CategoryShowcase from '../components/home/CategoryShowcase'
import { useProducts } from '../context/ProductContext'

const Home = () => {
  const { loadProducts } = useProducts()

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  return (
    <>
      <Helmet>
        <title>Lumine Beauty - Premium Beauty Products</title>
        <meta name="description" content="Discover luxury beauty products at Lumine Beauty. Explore our curated collection of premium makeup and skincare." />
      </Helmet>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Hero />
        <FeaturedProducts />
        <TrendingBrands />
        <CategoryShowcase />
      </motion.div>
    </>
  )
}

export default Home