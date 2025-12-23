import React, { useContext } from 'react'
import styles from "./AddBtn.module.css"
import { ShopContext } from '../../Context/ShopContext'
const AddButton = ({ productId, product }) => {
  const { addToCart,cart } = useContext(ShopContext)

// function AddToCart(){
//   // console.log("callingaa",cart)

// }

  return (
    <div className={` ${styles.AddButton}`}  onClick={()=>{addToCart(product,productId)}}>
      Add to Cart
    </div>
  )
}

export default AddButton
