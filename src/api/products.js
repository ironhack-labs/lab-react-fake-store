import api from "./client";

// GET/products

export function getProducts() {
    return api.get("/products").then(response => response.data)
}

//GET/product ID

export function getProduct(id) {
    return api.get(`/products/${id}`).then(response => response.data)
}

//Get cart

export function getShoppingCart(id) {
    return api.get(`/carts/${id}`).then(response => response.data)
}