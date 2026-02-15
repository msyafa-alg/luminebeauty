import { motion } from 'framer-motion'

const Badge = ({ type, label, onRemove }) => {
  const getBadgeStyles = () => {
    switch(type) {
      case 'tag':
        return 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 border-primary-200 dark:border-primary-800'
      case 'category':
        return 'bg-accent-nude dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800'
      case 'brand':
        return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700'
      case 'feature':
        return 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800'
      default:
        return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700'
    }
  }

  return (
    <motion.span
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      exit={{ scale: 0 }}
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs 
                 font-medium border ${getBadgeStyles()}`}
    >
      {label}
      {onRemove && (
        <button
          onClick={onRemove}
          className="ml-1.5 hover:text-gray-900 dark:hover:text-white focus:outline-none"
        >
          ×
        </button>
      )}
    </motion.span>
  )
}

export default Badge