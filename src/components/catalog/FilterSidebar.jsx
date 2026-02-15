import { useState, useEffect } from 'react'
import { useProducts } from '../../context/ProductContext'
import { fetchBrands, fetchProductTypes } from '../../services/api'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronDown, FiChevronUp } from 'react-icons/fi'

const FilterSidebar = () => {
  const { filters, setFilters, applyFilters } = useProducts()
  const [brands, setBrands] = useState([])
  const [types, setTypes] = useState([])
  const [expandedSections, setExpandedSections] = useState({
    brand: true,
    type: true,
    price: true,
    rating: true,
    tags: true
  })

  useEffect(() => {
    const loadFilterOptions = async () => {
      const [brandsData, typesData] = await Promise.all([
        fetchBrands(),
        fetchProductTypes()
      ])
      setBrands(brandsData)
      setTypes(typesData)
    }
    loadFilterOptions()
  }, [])

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }))
    applyFilters()
  }

  const handlePriceChange = (type, value) => {
    setFilters(prev => ({
      ...prev,
      priceRange: type === 'min' 
        ? [value, prev.priceRange[1]]
        : [prev.priceRange[0], value]
    }))
    applyFilters()
  }

  const clearFilters = () => {
    setFilters({
      brand: '',
      productType: '',
      priceRange: [0, 1000],
      rating: 0,
      tags: []
    })
    applyFilters()
  }

  const FilterSection = ({ title, section, children }) => (
    <div className="border-b border-gray-200 dark:border-gray-800 py-4">
      <button
        onClick={() => toggleSection(section)}
        className="flex items-center justify-between w-full text-left"
      >
        <h3 className="font-display font-semibold text-gray-900 dark:text-white">
          {title}
        </h3>
        {expandedSections[section] ? <FiChevronUp /> : <FiChevronDown />}
      </button>
      <AnimatePresence>
        {expandedSections[section] && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pt-4 space-y-2">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display font-semibold text-lg">Filters</h2>
        <button
          onClick={clearFilters}
          className="text-sm text-primary-600 hover:text-primary-700 
                   dark:text-primary-400 dark:hover:text-primary-300"
        >
          Clear All
        </button>
      </div>

      <FilterSection title="Brand" section="brand">
        <select
          value={filters.brand}
          onChange={(e) => handleFilterChange('brand', e.target.value)}
          className="w-full px-3 py-2 bg-gray-50 dark:bg-dark-card 
                   border border-gray-200 dark:border-gray-700 rounded-lg
                   focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="">All Brands</option>
          {brands.map(brand => (
            <option key={brand} value={brand}>{brand}</option>
          ))}
        </select>
      </FilterSection>

      <FilterSection title="Product Type" section="type">
        <select
          value={filters.productType}
          onChange={(e) => handleFilterChange('productType', e.target.value)}
          className="w-full px-3 py-2 bg-gray-50 dark:bg-dark-card 
                   border border-gray-200 dark:border-gray-700 rounded-lg
                   focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="">All Types</option>
          {types.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </FilterSection>

      <FilterSection title="Price Range" section="price">
        <div className="space-y-2">
          <div>
            <label className="text-sm text-gray-600 dark:text-gray-400">Min</label>
            <input
              type="range"
              min="0"
              max="1000"
              value={filters.priceRange[0]}
              onChange={(e) => handlePriceChange('min', parseInt(e.target.value))}
              className="w-full"
            />
            <span className="text-sm font-medium">${filters.priceRange[0]}</span>
          </div>
          <div>
            <label className="text-sm text-gray-600 dark:text-gray-400">Max</label>
            <input
              type="range"
              min="0"
              max="1000"
              value={filters.priceRange[1]}
              onChange={(e) => handlePriceChange('max', parseInt(e.target.value))}
              className="w-full"
            />
            <span className="text-sm font-medium">${filters.priceRange[1]}</span>
          </div>
        </div>
      </FilterSection>

      <FilterSection title="Rating" section="rating">
        <div className="space-y-2">
          {[4, 3, 2, 1].map(rating => (
            <label key={rating} className="flex items-center space-x-2">
              <input
                type="radio"
                name="rating"
                value={rating}
                checked={filters.rating === rating}
                onChange={(e) => handleFilterChange('rating', parseInt(e.target.value))}
                className="text-primary-600 focus:ring-primary-500"
              />
              <span>{rating}+ Stars</span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Tags" section="tags">
        <div className="space-y-2">
          {['Vegan', 'Organic', 'Cruelty Free', 'Gluten Free', 'Paraben Free'].map(tag => (
            <label key={tag} className="flex items-center space-x-2">
              <input
                type="checkbox"
                value={tag}
                checked={filters.tags.includes(tag.toLowerCase())}
                onChange={(e) => {
                  const newTags = e.target.checked
                    ? [...filters.tags, tag.toLowerCase()]
                    : filters.tags.filter(t => t !== tag.toLowerCase())
                  handleFilterChange('tags', newTags)
                }}
                className="text-primary-600 rounded focus:ring-primary-500"
              />
              <span>{tag}</span>
            </label>
          ))}
        </div>
      </FilterSection>
    </div>
  )
}

export default FilterSidebar