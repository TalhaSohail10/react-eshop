import React, { useContext } from 'react';
import styles from "./ShoppingCart.module.css";
import { FaRegTrashAlt } from "react-icons/fa";
import { ShopContext } from '../../Context/ShopContext';

const ShoppingCartDetail = () => {
  const { cart, total, increaseQty, decreaseQty, removeCart, clearCart, quantity } = useContext(ShopContext)

  return (
    <div className={styles.container}>
      <div className={styles.CartHeading}>
        <h1>Shopping Cart</h1>
        <h1>Items: ({quantity})</h1>
        <FaRegTrashAlt className={styles.trash} onClick={() => clearCart()} />
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th colSpan={2}>Product</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className={styles.productImg} colSpan={2}>
                <div className={styles.productInfo}>
                  <img
                    src="https://via.placeholder.com/70"
                    alt="product"
                  />
                  <span>Product Name</span>
                </div>
              </td>

              <td>
                <div className={styles.quantityBox}>
                  <button>-</button>
                  <span>1</span>
                  <button>+</button>
                </div>
              </td>

              <td>$100</td>
              <td>$100</td>
              <td className={styles.ActionBtn} > <FaRegTrashAlt /></td>
            </tr>
            {
              cart.length > 0 ? (
                cart.map((item) => (
                  <tr>
                    <td className={styles.productImg} colSpan={2}>
                      <div className={styles.productInfo}>

                        <img
                          src={item.image}
                          alt="product"
                        />
                        <span>{item.title}</span>
                      </div>

                    </td>
                    <td>
                      <div className={styles.quantityBox}>
                        <button onClick={() => decreaseQty(item.id)} >-</button>
                        <span>{item.amount}</span>
                        <button onClick={() => increaseQty(item.id)}  >+</button>
                      </div>

                    </td>

                    <td>
                      <span>  {item.price}</span>
                    </td>
                    <td> {item.price * item.amount}</td>
                    <td className={styles.ActionBtn} > <FaRegTrashAlt onClick={() => removeCart(item.id)} /></td>

                  </tr>
                ))
              ) : (
              <tr>
         <td colSpan="6">Your cart is empty</td>
       </tr>
              )
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ShoppingCartDetail
