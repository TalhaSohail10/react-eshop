import React, { useContext } from 'react'
import ShoppingCartDetail from '../../components/ShoppingCartDetails/ShoppingCartDetail'
import CartSummary from '../../components/CartSummary/CartSummary'
import styles from "./Cart.module.css"
import { ShopContext } from '../../Context/ShopContext'

const Cart = () => {
  const {cart,total ,addToCart, increaseQty, decreaseQty, removeCart, clearCart, quantity }  = useContext(ShopContext)
    return (
    <div className={styles['cartContainer']}>
      <ShoppingCartDetail />
      <CartSummary />
    </div>
  )
}

export default Cart
