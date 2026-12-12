import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProduct } from "../api/products";


function ProductDetailsPage() {
  // The state variable `product` is currently an empty object {},
  // but you should use it to store the response from the Fake Store API (the product details).
  const [product, setProduct] = useState({});
  const { productId } = useParams()

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")



  useEffect(() => {
    getProduct(productId)
    .then(product => setProduct(product))
    .catch(err => setError(err))
    .finally(() => setLoading(false))
  }, [productId])

  if (loading) {
    return <div> Cargando producto...</div>
  }

  if (error) {
    return <div>{error.message}</div>
  }

  return (
    <div className="productDetailsPage">
      <img src={product.image} />
      <p className="category">{product.category}</p>
      <p className="title"> {product.title}</p>
      <div className="priceDescription">
        <p>{product.description}</p>
        <p className="price">${product.price}</p>
      </div>
      <Link to={"/"}>
      <button> Volver </button>
      </Link>
    </div>
  );
}

export default ProductDetailsPage;
