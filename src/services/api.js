import axios from 'axios'

const BASE_URL = 'https://makeup-api.herokuapp.com/api/v1/products.json'

export const fetchProducts = async (params = {}) => {
  try {
    const response = await axios.get(BASE_URL, { params })
    return response.data
  } catch (error) {
    console.error('Error fetching products:', error)
    throw error
  }
}

export const fetchProductById = async (id) => {
  try {
    const response = await axios.get(`${BASE_URL}/${id}`)
    return response.data
  } catch (error) {
    console.error('Error fetching product:', error)
    throw error
  }
}

export const fetchBrands = async () => {
  try {
    const response = await axios.get(BASE_URL)
    const brands = [...new Set(response.data.map(p => p.brand).filter(Boolean))]
    return brands.sort()
  } catch (error) {
    console.error('Error fetching brands:', error)
    throw error
  }
}

export const fetchProductTypes = async () => {
  try {
    const response = await axios.get(BASE_URL)
    const types = [...new Set(response.data.map(p => p.product_type).filter(Boolean))]
    return types.sort()
  } catch (error) {
    console.error('Error fetching product types:', error)
    throw error
  }
}