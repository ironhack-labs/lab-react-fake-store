import api from './client'

// GET /products
export async function getProducts() {
  const response = await api.get('/products')
  return response.data
}


// GET /product/:id
export function getProduct(id) {
  return api.get(`/products/${id}`).then(response => response.data)
}