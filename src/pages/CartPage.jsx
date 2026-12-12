import { useState, useEffect } from 'react';
import axios from 'axios';

function CartPage() {

    const [cartProducts, setCartPoducts] = useState([])

    useEffect(() => {
        axios.get("https://fakestoreapi.com/carts/:id")
            .then((response) => {
               
                const items = response.data.products

                const requests = item.map((item) => {
                     return axios.get(
                        `https://fakestoreapi.com/products/${item.productId}`
                     )
                     .then((response) => {
                        return {
                            ...response.data,
                            quantity: item.quantity
                        }
                     })
                })

                return promise.all(requests)
            })

            .then((products) => {
                setCartProducts(products)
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