import { useEffect } from "react";
import { getCart } from "../api/products";
import { useNavigate, useParams } from "react-router-dom";

function CartPage() {
  const navigate = useNavigate()
  const { productId } = useParams()
  useEffect(() => {
    getCart(productId)
    .then(() => navigate(`cart/${productId}`))
  }, [productId, navigate])

  return (
    <h1>ESTO ES EL CARRITO</h1>
  )
}

export default CartPage