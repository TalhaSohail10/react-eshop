import axios from "axios";
import { createContext, useEffect, useState } from "react";
import React from 'react'


export const ShopContext = createContext()



const ShopContextProvider = ({ children }) => {

    const [fakeData, setFakeData] = useState([])
    const [cart, setCart] = useState([])
    const [quantity, setQuantity] = useState(0)
    const [total, setTotal] = useState(0)



    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('https://fakestoreapi.com/products/')
                setFakeData(response.data)

            }
            catch (err) {
                console.log("Error : ", err)
            }
        }

        fetchData()
        // console.log(response.data())

    }, [])


    useEffect(() => {

        const total = cart.reduce((accumulator, currentItem) => {
            const priceNumber = parseFloat(currentItem.price);
            if (isNaN(priceNumber)) {
                return accumulator
            }
            return accumulator + priceNumber * currentItem.amount
        }, 0)
        setTotal(total)
    }, [cart])


    useEffect(() => {
        if (cart) {
            const qty = cart.reduce((accumulator, currentItem) => {
                // const qtyNumber = parseFloat(currentItem.quantity);
                // if (isNaN(qtyNumber)) {
                //     return accumulator
                // }
                return accumulator + currentItem.amount;
            }, 0)
            setQuantity(qty)

        }


    }, [cart])


    useEffect(() => {
        console.log("Cart UPDATED:", cart);
    }, [cart]);

    const addToCart = (product, id) => {
        const exists = cart.find((item) => item.id === id);

        if (exists) {
            const updated = cart.map((item) =>
                item.id === id
                    ? { ...item, amount: item.amount + 1 }
                    : item
            );
            setCart(updated);
        } else {
            const newItem = { ...product, amount: 1 };
            setCart([...cart, newItem]);
        }

        // This will show OLD cart, because state updates later
        // console.log("Cart updated:", cart);
    };

    const clearCart = () => {
        setCart([])
        console.log("Cart is empty")
    }
    const removeCart = (id) => {
        const newCart = cart.filter(item => {
            return item.id !== id
        })
        setCart(newCart)
        console.log("Product Removed successfully")
    }


    const increaseQty = (id) => {
        const cartItem = cart.find((item) => item.id === id);
        if (cartItem) addToCart(cartItem, id);
    };

    const decreaseQty = (id) => {
        const cartItem = cart.find((item) => item.id === id);

        if (!cartItem) return;

        if (cartItem.amount === 1) {
            removeCart(id);
            return;
        }

        const updatedCart = cart.map((item) =>
            item.id === id
                ? { ...item, amount: item.amount - 1 }
                : item
        );

        setCart(updatedCart);
    };


    return (
        <ShopContext.Provider value={{ fakeData, cart, addToCart, increaseQty, decreaseQty, removeCart, clearCart, cart, total, quantity, }} >
            {children}
        </ShopContext.Provider>


    )
}

export default ShopContextProvider
