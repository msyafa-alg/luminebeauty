import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { useProducts } from '../context/ProductContext'
import { useDebounce } from '../hooks/useDebounce'
import { useInfiniteScroll } from '../hooks/useInfiniteScroll'
import FilterSidebar from '../components/catalog/FilterSidebar'
import ProductGrid from '../components/catalog/ProductGrid'
import SearchBar from '../components/catalog/SearchBar'
import SortOptions from '../components/catalog/SortOptions'
import Button from '../components/common/Button'
import { FiFilter, FiX } from 'react-icons/fi'

const Catalog = () => {
  const {
    filteredProducts,
    loading,
    error,
    loadProducts,
    applyFilters,
    setSearchQuery,
    setSortBy
  } = useProducts()

  const [showMobileFilter, setShowMobileFilter] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const debouncedSearch = useDebounce(searchTerm, 500)

  const { displayedItems, hasMore, loading: loadingMore } = 
    useInfiniteScroll(filteredProducts, 12)

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  useEffect(() => {
    setSearchQuery(debouncedSearch)
  }, [debouncedSearch, setSearchQuery])

  useEffect(() => {
    applyFilters()
  }, [applyFilters])

  const handleSortChange = (value) => {
    setSortBy(value)
    applyFilters()
  }

  return (
    <>
      <Helmet>
        <title>Product Catalog - Lumine Beauty</title>
        <meta name="description" content="Browse our extensive collection of premium beauty products. Filter by brand, price, rating, and more." />
      </Helmet>

      <div className="pt-20 min-h-screen bg-white dark:bg-dark-bg">
        <div className="container mx-auto px-4 md:px-6 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900 dark:text-white mb-2">
              Product Catalog
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Discover {filteredProducts.length} premium beauty products
            </p>
          </motion.div>

          {/* Search and Sort Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <SearchBar value={searchTerm} onChange={setSearchTerm} />
            </div>
            <div className="flex gap-2">
              <SortOptions onSortChange={handleSortChange} />
              <Button
                variant="outline"
                onClick={() => setShowMobileFilter(true)}
                className="md:hidden"
                icon={<FiFilter />}
              >
                Filter
              </Button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex gap-8">
            {/* Desktop Filter Sidebar */}
            <div className="hidden md:block w-64 flex-shrink-0">
              <FilterSidebar />
            </div>

            {/* Product Grid */}
            <div className="flex-1">
              <ProductGrid 
                products={displayedItems}
                loading={loading}
                error={error}
                hasMore={hasMore}
                loadingMore={loadingMore}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Sidebar */}
      <AnimatePresence>
        {showMobileFilter && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMobileFilter(false)}
              className="fixed inset-0 bg-black/50 z-50 md:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween' }}
              className="fixed right-0 top-0 h-full w-80 bg-white dark:bg-dark-bg 
                       shadow-2xl z-50 md:hidden overflow-y-auto"
            >
              <div className="sticky top-0 bg-white dark:bg-dark-bg p-4 border-b 
                            border-gray-200 dark:border-gray-800 flex justify-between items-center">
                <h3 className="font-display font-semibold text-lg">Filters</h3>
                <button
                  onClick={() => setShowMobileFilter(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-dark-card rounded-lg"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4">
                <FilterSidebar />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Catalog