import axios from "axios";
import { use, useEffect } from "react";
import { useState } from "react";
import { getProducts } from "../api/products";
import { Link } from "react-router-dom";


function ProductListPage() {
  // The state variable `products` is currently an empty array [], 
  // but you should use it to store the response from the Fake Store API (the list of products).
  const [products, setProducts] = useState([]);
  
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  // To fetch the list of products, set up an effect with the `useEffect` hook:

  useEffect(() => {
   getProducts()
   .then(products => setProducts(products))
   .catch(err => setError(err))
   .finally(() => setLoading(false))
  }, [])


  if (loading) {
    return <div> Cargando productos...</div>
  }
  

  if (error) {
    return <div> {error.message} </div>
  }


  return (
    <div className="ProductListPage">
      {products.map((product) => (
        <Link key={product.id} className="card" to={`/product/details/${product.id}`}> 
          <img src={product.image} />
          <p className="title">{product.title}</p>
          <p>{product.category}</p>
          <p>${product.price}</p>
          <p>{product.description.slice(0, product.description.indexOf(" ", 40))}...</p>
        </Link>
      ))}
    </div>
  );
}

export default ProductListPage;
