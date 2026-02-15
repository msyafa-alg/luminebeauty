import { FiAlertCircle, FiRefreshCw } from 'react-icons/fi'
import Button from './Button'

const ErrorState = ({ message = 'Something went wrong', onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-full 
                    flex items-center justify-center mb-4">
        <FiAlertCircle className="w-10 h-10 text-red-600 dark:text-red-400" />
      </div>
      <h3 className="text-xl font-display font-semibold text-gray-900 dark:text-white mb-2">
        Oops! Error Occurred
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md">
        {message}
      </p>
      {onRetry && (
        <Button onClick={onRetry} variant="primary" icon={<FiRefreshCw />}>
          Try Again
        </Button>
      )}
    </div>
  )
}

export default ErrorState