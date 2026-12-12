import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCart } from "../api/carts";
import { getProducts } from "../api/products";

import "./ProductListPage.css";

function CartPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCart(5)
      .then(cart => {
        return getProducts().then(allProducts => {
          const cartProducts = cart.products.map(item => {
            const product = allProducts.find(
              product => product.id === item.productId
            );

            return {
              ...product,
              quantity: item.quantity
            };
          });

          setProducts(cartProducts);
        });
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="CartPage">
      <h1>Shopping Cart</h1>

      {loading && <p className="loading">Cart loading...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="product-list content">
          {products.map(product => (
            <div key={product.id} className="card">
              <img
                src={product.image}
                alt={product.title}
                className="thumb"
              />

              <Link
                to={`/product/details/${product.id}`}
                className="name"
              >
                {product.title}
              </Link>

              <p className="category">{product.category}</p>
              <p className="price">{product.price} $</p>
              <p>Quantity: {product.quantity}</p>
            </div>
          ))}
        </div>
      )}

      <Link to="/" className="btn-primary">Back</Link>
    </div>
  );
}

export default CartPage;