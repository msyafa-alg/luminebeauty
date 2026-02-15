const SkeletonLoader = ({ type = 'card', count = 1 }) => {
  const renderSkeleton = () => {
    switch(type) {
      case 'card':
        return (
          <div className="premium-card p-4">
            <div className="skeleton h-48 w-full rounded-lg mb-4" />
            <div className="skeleton h-4 w-3/4 mb-2" />
            <div className="skeleton h-4 w-1/2 mb-4" />
            <div className="skeleton h-6 w-1/3" />
          </div>
        )
      case 'detail':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="skeleton h-96 w-full rounded-2xl" />
            <div className="space-y-4">
              <div className="skeleton h-8 w-3/4" />
              <div className="skeleton h-4 w-full" />
              <div className="skeleton h-4 w-full" />
              <div className="skeleton h-4 w-2/3" />
              <div className="skeleton h-10 w-1/3 mt-6" />
            </div>
          </div>
        )
      default:
        return <div className="skeleton h-32 w-full" />
    }
  }

  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="animate-fade-in">
          {renderSkeleton()}
        </div>
      ))}
    </>
  )
}

export default SkeletonLoader