import { useEffect, useState } from "react";
import { getProducts } from "../api/products";
import { Link } from "react-router-dom";


function ProductListPage() {
  // The state variable `products` is currently an empty array [], 
  // but you should use it to store the response from the Fake Store API (the list of products).
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  // To fetch the list of products, set up an effect with the `useEffect` hook:
  useEffect(() => {
    getProducts()
    .then(data => setProducts(data))
    .catch(err => setError(err.message))
    .finally(() => setLoading(false))
  }, [])

  if(loading) {
    return(
      <p>Está cargando...</p>
    )
  }
  if(error){
    return (
      <h1>{error}</h1>
    )
  }

  return (
    <div className="ProductListPage">
      <h1>Products</h1>
        {products.map(product => (
          <Link key={product.id} to={`/product/details/${product.id}`}>
            <div className="card">
                <img src={product.image}></img>
                <h2>{product.title}</h2>
                <p>{product.category}</p>
                <p>${product.price}</p>
                <p>{product.description}</p>
            </div>
          </Link>
        ))}
    </div>
  );
}

export default ProductListPage;
