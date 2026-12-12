import { useEffect, useState } from "react";
import { getCart, getProducts } from "../api/products";

function CartPage() {
 const [cart, setCart] = useState({})
 const [products, setProducts] = useState([])

 useEffect(() => {
  getProducts().then(data => setProducts(data))
  getCart(5).then(data => setCart(data))
 }, [])

 let cartProducts = []
  if(cart.products && products.length !== 0){
    cartProducts = cart.products.map(cartItem => {
      const foundProduct = products.find(p => p.id === cartItem.productId)
      return {...foundProduct, quantity: cartItem.quantity}
    })
  }


  return (
    <>
    <h1>ESTO ES EL CARRITO</h1>
    {cartProducts.map(product => (
      <div key={product.id} className="flex-center">
        <img className="card" src={product.image}></img>
        <h1 className="card">{product.title}</h1>
        <p className="card">${product.price}</p>
        <p className="card">Quantity: {product.quantity}</p>
      </div>
    ))}
    </>
  )
}

export default CartPage