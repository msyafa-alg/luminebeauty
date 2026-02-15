import { FiStar } from 'react-icons/fi'

const Rating = ({ value = 4.5, max = 5, size = 'md', showValue = true }) => {
  const sizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  }

  const roundedValue = Math.round(value * 2) / 2 // Round to nearest 0.5
  const fullStars = Math.floor(roundedValue)
  const hasHalfStar = roundedValue % 1 !== 0

  return (
    <div className="flex items-center space-x-1">
      <div className="flex items-center">
        {[...Array(max)].map((_, i) => {
          if (i < fullStars) {
            return (
              <FiStar
                key={i}
                className={`${sizes[size]} fill-yellow-400 text-yellow-400`}
              />
            )
          } else if (i === fullStars && hasHalfStar) {
            return (
              <div key={i} className="relative">
                <FiStar className={`${sizes[size]} text-yellow-400`} />
                <div className="absolute inset-0 overflow-hidden w-1/2">
                  <FiStar className={`${sizes[size]} fill-yellow-400 text-yellow-400`} />
                </div>
              </div>
            )
          } else {
            return (
              <FiStar
                key={i}
                className={`${sizes[size]} text-gray-300 dark:text-gray-600`}
              />
            )
          }
        })}
      </div>
      {showValue && (
        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
          ({value})
        </span>
      )}
    </div>
  )
}

export default Rating