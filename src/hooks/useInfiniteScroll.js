import { useState, useEffect, useCallback } from 'react'

export const useInfiniteScroll = (items, itemsPerPage = 12) => {
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [loading, setLoading] = useState(false)

  const displayedItems = items.slice(0, page * itemsPerPage)
  const totalPages = Math.ceil(items.length / itemsPerPage)

  useEffect(() => {
    setHasMore(page < totalPages)
  }, [page, totalPages])

  const loadMore = useCallback(() => {
    if (hasMore && !loading) {
      setLoading(true)
      setTimeout(() => {
        setPage(prev => prev + 1)
        setLoading(false)
      }, 500)
    }
  }, [hasMore, loading])

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = document.documentElement.scrollTop
      const scrollHeight = document.documentElement.scrollHeight
      const clientHeight = document.documentElement.clientHeight

      if (scrollTop + clientHeight >= scrollHeight - 100) {
        loadMore()
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [loadMore])

  return { displayedItems, hasMore, loading, loadMore }
}