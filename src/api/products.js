import api from './client'

// GET /products
export async function getProducts() {
  const response = await api.get('/products')
  return response.data
}