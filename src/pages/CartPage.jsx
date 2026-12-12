import { useEffect, useState } from "react";
import axios from "axios";

function CartPage(){

    const [cart,setCart] = useState([])

    useEffect(()=>{
        axios.get('https://fakestoreapi.com/carts/5')
        .then((response)=>{const cartProdutcs = response.data.products;
        axios.get('https://fakestoreapi.com/products')
        .then((response)=> setCart(cartProdutcs.map((el)=>(
            response.data.find((e)=> e.id === el.productId )
        ))))})
        
    },[])
    return(
        <div className="CartPage">
            {cart.map((item)=>(
                <div key = {item.id}>
                    <img src={item.image} alt="" />
                    <p>{item.title}</p>
                    <p>{item.price}</p>
                    <p>{item.description}</p>
                    <p>{item.category}</p>
                </div>
            ))}
        </div>
    )
}

export default CartPage