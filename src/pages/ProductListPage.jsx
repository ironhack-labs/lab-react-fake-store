import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from 'axios'

function ProductListPage() {
  // The state variable `products` is currently an empty array [], 
  // but you should use it to store the response from the Fake Store API (the list of products).
  const [products, setProducts] = useState([]);

  // To fetch the list of products, set up an effect with the `useEffect` hook:
useEffect(()=>{
  axios.get('https://fakestoreapi.com/products').then((response) => {
      // Handle success
      setProducts(response.data)
      console.log(response.data);
    })
    .catch((error) => {
      // Handle error
      console.log(error);
    })
},[])

  return (
    <div className="ProductListPage">
      {products.map((product)=>(
        <Link to = {`/product/details/${product.id}`} className = 'flex-center' key = {product.id}>
          <img src={product.image} alt="image" />
          <p>{product.title}</p>
          <p>{product.price}</p>
          <p>{product.description}</p>
          <p>{product.category}</p>
        </Link>
      ))}
    </div>
  );
}

export default ProductListPage;
