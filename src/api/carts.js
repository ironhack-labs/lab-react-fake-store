import api from "./client";

export function getCart(id) {
  return api.get(`/carts/${id}`).then(response => response.data)
}
