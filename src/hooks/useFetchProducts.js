import { useState, useEffect } from 'react'
import { fetchProducts } from '../services/api'

export const useFetchProducts = (params = {}) => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const result = await fetchProducts(params)
        setData(result)
        setError(null)
      } catch (err) {
        setError('Failed to fetch products')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [JSON.stringify(params)])

  return { data, loading, error }
}