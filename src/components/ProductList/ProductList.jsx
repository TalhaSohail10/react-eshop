import React, { useContext } from 'react'
import { ShopContext } from '../../Context/ShopContext'
import ProductCart from '../ProductCart/ProductCart'
import styles from "./ProductList.module.css"
const ProductList = () => {
    const { fakeData,addToCart } = useContext(ShopContext)
    console.log(fakeData[0])
    return (
        <div className={styles['Product-container']} >
            <h1 className={styles.title} >Our  Collections</h1>
            <div className={ styles['cart-container'] } >


                {
                    fakeData.map(item => (
                        <p>
                            {/* {item.id} */}
                            <ProductCart data={item} />
                        </p>
                    ))
                }
            </div>
        </div>
        )
}

export default ProductList
