import React, { useContext } from 'react'
import styles from "./CartSummary.module.css"
import { ShopContext } from '../../Context/ShopContext'

const CartSummary = () => {
  const { quantity, total } = useContext(ShopContext)

  return (
    <div className={styles.container} >
      <h1>Cart Summary</h1>

      <div>
        <table>
          <tbody>
            <tr>
              <th>Total Items : </th>
              <td>{quantity}</td>
            </tr>

            <tr>
              <th>Subtotal : </th>
              <td>${total.toFixed(2)}</td>
            </tr>

            <tr>
              <th>Tax Charges  :</th>
              <td>0.00</td>
            </tr>

            <tr>
              <th>Total Amount :</th>
              <td>${total.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <button>Checkout</button>
    </div>
  )
}

export default CartSummary
