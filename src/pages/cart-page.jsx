import { use, useEffect, useState } from "react"
import { getProducts, getShoppingCart } from "../api/products"
import { Link } from "react-router-dom"

function CartPage () {

    const [cart, setCart] = useState({})
    const [products, setProducts] = useState([])
    
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        Promise.all([
            getShoppingCart(5),
            getProducts()
        ])
            .then(([cart, products]) => {
                setCart(cart)
                setProducts(products)
            })
            .catch(err => setError(err))
            .finally(() => setLoading(false))
    }, [])


    if (loading) {
        return <div> Cargando carrito...</div>
    }

    if (error) {
        return <div> {error.message} </div>
    }

    const filteredProducts = products.filter((product) => {
        return cart.products.some((cartProduct) => cartProduct.productId === product.id)
        
    })

    return <div>
        {filteredProducts.map((product) => (
        <Link key={product.id} className="card" to={`/product/details/${product.id}`}> 
          <img src={product.image} />
          <p className="title">{product.title}</p>
          <p>{product.category}</p>
          <p>${product.price}</p>
          <p>{product.description.slice(0, product.description.indexOf(" ", 40))}...</p>
        </Link>
        ))}
    </div>
}

export default CartPage