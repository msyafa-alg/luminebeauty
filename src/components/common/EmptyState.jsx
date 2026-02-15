import { FiInbox } from 'react-icons/fi'
import Button from './Button'
import { Link } from 'react-router-dom'

const EmptyState = ({ 
  title = 'No items found', 
  message = 'Try adjusting your filters or search query',
  action,
  actionText = 'Browse Products',
  actionLink = '/catalog'
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="w-24 h-24 bg-primary-50 dark:bg-primary-900/20 rounded-full 
                    flex items-center justify-center mb-6">
        <FiInbox className="w-12 h-12 text-primary-400 dark:text-primary-600" />
      </div>
      <h3 className="text-xl font-display font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md">
        {message}
      </p>
      {action && (
        <Link to={actionLink}>
          <Button variant="outline">{actionText}</Button>
        </Link>
      )}
    </div>
  )
}

export default EmptyState