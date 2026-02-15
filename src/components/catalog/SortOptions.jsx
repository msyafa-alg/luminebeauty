import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronDown, FiArrowUp, FiArrowDown, FiStar } from 'react-icons/fi'

const SortOptions = ({ onSortChange }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedOption, setSelectedOption] = useState('')

  const sortOptions = [
    { value: 'price-asc', label: 'Price: Low to High', icon: <FiArrowUp className="w-4 h-4" /> },
    { value: 'price-desc', label: 'Price: High to Low', icon: <FiArrowDown className="w-4 h-4" /> },
    { value: 'rating-desc', label: 'Highest Rated', icon: <FiStar className="w-4 h-4" /> },
    { value: 'name-asc', label: 'Name: A to Z', icon: <FiArrowUp className="w-4 h-4 rotate-45" /> },
  ]

  const handleSelect = (option) => {
    setSelectedOption(option.value)
    onSortChange(option.value)
    setIsOpen(false)
  }

  const getSelectedLabel = () => {
    const option = sortOptions.find(opt => opt.value === selectedOption)
    return option ? option.label : 'Sort by'
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="h-12 px-4 bg-gray-50 dark:bg-dark-card 
                 border border-gray-200 dark:border-gray-700 rounded-xl
                 flex items-center space-x-2 hover:border-primary-500
                 dark:hover:border-primary-400 transition-colors
                 text-gray-700 dark:text-gray-300 min-w-[160px]"
      >
        <span className="flex-1 text-left">{getSelectedLabel()}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <FiChevronDown className="w-5 h-5" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-14 right-0 w-64 bg-white dark:bg-dark-card
                     border border-gray-200 dark:border-gray-700 rounded-xl
                     shadow-xl z-10 overflow-hidden"
          >
            {sortOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSelect(option)}
                className={`w-full px-4 py-3 flex items-center space-x-3
                         hover:bg-gray-50 dark:hover:bg-gray-800
                         transition-colors text-left
                         ${selectedOption === option.value 
                           ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20' 
                           : 'text-gray-700 dark:text-gray-300'
                         }`}
              >
                <span className="text-lg">{option.icon}</span>
                <span className="flex-1 text-sm">{option.label}</span>
                {selectedOption === option.value && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-2 h-2 bg-primary-600 rounded-full"
                  />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default SortOptions