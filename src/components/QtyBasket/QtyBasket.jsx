import React, { useContext } from 'react'
import { BsCart4 } from "react-icons/bs";
import styles from "./qtyBasket.module.css"
import { Link } from 'react-router-dom';
import { ShopContext } from "../../Context/ShopContext"
const QtyBasket = () => {

   const { quantity } = useContext(ShopContext)
  return (
    <>
      <div className={styles.cartItem}>
     <Link to ="/cart" > <BsCart4 /></Link>
          <span className={styles.nav_qty}>{quantity}</span>
    </div >
  </>
  )
}

export default QtyBasket
