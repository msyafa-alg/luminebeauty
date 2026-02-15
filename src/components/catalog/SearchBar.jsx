import { useState, useEffect, useRef } from 'react'
import { FiSearch, FiX } from 'react-icons/fi'
import { motion, AnimatePresence } from 'framer-motion'

const SearchBar = ({ value, onChange }) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [localValue, setLocalValue] = useState(value)
  const inputRef = useRef(null)

  useEffect(() => {
    setLocalValue(value)
  }, [value])

  const handleChange = (e) => {
    setLocalValue(e.target.value)
    onChange(e.target.value)
  }

  const handleClear = () => {
    setLocalValue('')
    onChange('')
    inputRef.current?.focus()
  }

  return (
    <div className="relative w-full">
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={localValue}
          onChange={handleChange}
          onFocus={() => setIsExpanded(true)}
          onBlur={() => setIsExpanded(false)}
          placeholder="Search products..."
          className="w-full h-12 pl-12 pr-10 bg-gray-50 dark:bg-dark-card 
                   border border-gray-200 dark:border-gray-700 rounded-xl
                   focus:outline-none focus:ring-2 focus:ring-primary-500 
                   focus:border-transparent transition-all duration-300
                   text-gray-900 dark:text-white placeholder-gray-400
                   dark:placeholder-gray-500"
        />
        <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 
                           text-gray-400 dark:text-gray-500 w-5 h-5" />
        
        <AnimatePresence>
          {localValue && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={handleClear}
              className="absolute right-3 top-1/2 transform -translate-y-1/2
                       p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700
                       transition-colors"
            >
              <FiX className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Search Tips */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-14 left-0 right-0 bg-white dark:bg-dark-card
                     border border-gray-200 dark:border-gray-700 rounded-xl
                     shadow-lg p-4 z-10"
          >
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
              Search tips:
            </p>
            <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
              <li>• Search by product name, brand, or category</li>
              <li>• Use keywords like "lipstick", "foundation", etc.</li>
              <li>• Try searching for specific brands</li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default SearchBar