import React, { createContext, useState, useContext, useCallback } from 'react'
import { fetchProducts } from '../services/api'

const ProductContext = createContext()

export const useProducts = () => {
  const context = useContext(ProductContext)
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider')
  }
  return context
}

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState({
    brand: '',
    productType: '',
    priceRange: [0, 1000],
    rating: 0,
    tags: []
  })
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('')

  const loadProducts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchProducts()
      setProducts(data)
      setFilteredProducts(data)
    } catch (err) {
      setError('Failed to load products. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  const applyFilters = useCallback(() => {
    let result = [...products]

    // Apply search
    if (searchQuery) {
      result = result.filter(p => 
        p.name?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Apply brand filter
    if (filters.brand) {
      result = result.filter(p => p.brand === filters.brand)
    }

    // Apply product type filter
    if (filters.productType) {
      result = result.filter(p => p.product_type === filters.productType)
    }

    // Apply price range filter
    result = result.filter(p => 
      parseFloat(p.price) >= filters.priceRange[0] && 
      parseFloat(p.price) <= filters.priceRange[1]
    )

    // Apply rating filter
    if (filters.rating > 0) {
      result = result.filter(p => p.rating >= filters.rating)
    }

    // Apply tags filter
    if (filters.tags.length > 0) {
      result = result.filter(p => 
        filters.tags.every(tag => p.tag_list?.includes(tag))
      )
    }

    // Apply sorting
    if (sortBy) {
      result.sort((a, b) => {
        switch(sortBy) {
          case 'price-asc':
            return parseFloat(a.price) - parseFloat(b.price)
          case 'price-desc':
            return parseFloat(b.price) - parseFloat(a.price)
          case 'rating-desc':
            return (b.rating || 0) - (a.rating || 0)
          case 'name-asc':
            return (a.name || '').localeCompare(b.name || '')
          default:
            return 0
        }
      })
    }

    setFilteredProducts(result)
  }, [products, filters, searchQuery, sortBy])

  return (
    <ProductContext.Provider value={{
      products,
      filteredProducts,
      loading,
      error,
      filters,
      searchQuery,
      sortBy,
      setFilters,
      setSearchQuery,
      setSortBy,
      loadProducts,
      applyFilters
    }}>
      {children}
    </ProductContext.Provider>
  )
}