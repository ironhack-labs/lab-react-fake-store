import api from './client'

export function getProducts() {
  return api.get("/products").then(response => response.data)
}

export function getProduct(id) {
  return api.get(`/products/${id}`).then(response => response.data)
}

export function getCart(id) {
  return api.get(`/carts/${id}`).then(response => response.data)
}