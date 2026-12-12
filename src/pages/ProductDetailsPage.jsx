import { useEffect, useState } from "react";
import { getProduct } from "../api/products"
import { Link, useParams } from "react-router-dom";

import './ProductDetailsPage.css'


function ProductDetailsPage() {
  const { productId } = useParams()

  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getProduct(productId)
      .then(data => setProduct(data))
      .catch(err => {
        if (err.response && err.response.status === 404) {
          setError('Este producto no existe')
        } else {
          setError(err.message)
        }
      })
      .finally(() => setLoading(false))
  }, [productId])

  return (
    <div className="ProductDetailsPage">
    {loading && <p className="loading">Product loading...</p>}
    {error && <p className="error">{error}</p>}

    {!loading && !error && (
      <div className="product-detail">
        <img src={product.image} alt={product.title} className="thumb" />
        <p className="category">{product.category}</p>
        <p className="title">{product.title}</p>
        <div className="flex-center content">
          <p className="description ">{product.description}</p>
          <p className="price">{product.price} $</p>
        </div>
        <Link to="/" className="btn-primary">Back</Link>
      </div>

    )}
    </div>
  );
}

export default ProductDetailsPage;
