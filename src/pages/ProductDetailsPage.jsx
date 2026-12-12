import { useEffect, useState } from "react";
import { getProduct } from "../api/products";
import { Link, useParams } from "react-router-dom";


function ProductDetailsPage() {
  // The state variable `product` is currently an empty object {},
  // but you should use it to store the response from the Fake Store API (the product details).
  const [product, setProduct] = useState({});
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)


  // The `productId` coming from the URL parameter is available in the URL path.
  // You can access it with the `useParams` hook from react-router-dom.
  const { productId } = useParams()

  // To fetch the product details, set up an effect with the `useEffect` hook:
  useEffect(() => {
    setLoading(true)
    setError(null)
    getProduct(productId)
    .then(data => setProduct(data))
    .catch(err => setError(err.message))
    .finally(() => setLoading(false))
  }, [productId])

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
    <div className="ProductDetailsPage">
    <img src={product.image}></img>
    <button className="btn-primary">{product.category}</button>
    <h1>{product.title}</h1>
    <div className="flex-center">
      <p className="card">{product.description}</p>
      <p className="card">${product.price}</p>
    </div>
    <Link to="/" className="btn-secondary">Back</Link>
    </div>
  );
}

export default ProductDetailsPage;
