import { useEffect, useState } from "react";
import { getProducts } from '../api/products';

import './ProductListPage.css'
import { Link } from "react-router-dom";

function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [] );


  return (
    <div className="ProductListPage">
      {loading && <p className="loading">Store loading...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="product-list content">
          {products.map(product => (
            <div key={product.id} className="card">
              <img src={product.image} alt={product.title} className="thumb" />
              <Link to={`/products/details/${product.id}`} className="name">{product.title}</Link>
              <p className="category">{product.category}</p>
              <p className="price">{product.price}</p>
              <p className="description">{product.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductListPage;
