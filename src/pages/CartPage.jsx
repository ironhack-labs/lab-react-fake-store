import { useState, useEffect } from 'react';
import axios from 'axios';

function CartPage() {

    const [cartProducts, setCartProducts] = useState([])

    useEffect(() => {

      Promise.all([
        axios.get("https://fakestoreapi.com/carts/5"),
        axios.get("https://fakestoreapi.com/products")
      ])
            .then(([cartResponse, productsResponse]) => {
               
                const items = cartResponse.data.products
                const products = productsResponse.data

                const detailedCart = items.map((item) => {
                    const product = products.find((product) => 
                        productId === item.productId
                )

                return {
                    ...product,
                    quantity: item.quantity

                }
                })
            
                setCartProducts(detailedCart)

                })

            .catch((error) => {
                console.log(error)
            })
    }, [])

    return (
        <div className="CartPage">
            <h1>Shopping Cart</h1>

            {cartProducts.map((product) => (
                <div className="Card" key={product.id}>
                    <img src={product.image} alt={product.title} />
                    <h2>{product.title}</h2>
                    <p>Quantity: {product.quantity}</p>
                    <p>Price: ${(product.price * product.quantity).toFixed(2)}</p>
                </div>    
            ))}
        </div>    
    )
}

export default CartPage