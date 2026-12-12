import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';



function ProductDetailsPage() {
  // The state variable `product` is currently an empty object {},
  // but you should use it to store the response from the Fake Store API (the product details).
  const [product, setProduct] = useState({});

  const { productId } = useParams()

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${productId}`)
         .then((response) => {
            setProduct(response.data)
         })
         .catch((error) => {
           console.log(error)
         })
  }, [productId])

  if (!product) {
    return <p>Loading...</p>
  }


  // The `productId` coming from the URL parameter is available in the URL path.
  // You can access it with the `useParams` hook from react-router-dom.


  // To fetch the product details, set up an effect with the `useEffect` hook:



  return (
    <div className="ProductDetailsPage">
      <img src={product.image} alt={product.title} />
      <h2>{product.title}</h2>
      <p>Category: {product.category}</p>
      <p>{product.description}</p>
      <p>Price: ${product.price}</p>
    </div>
  );
}

export default ProductDetailsPage;
