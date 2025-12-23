import React from 'react'
import styles from "./brand.module.css"
import { MdStarBorderPurple500 } from "react-icons/md";
const BrandRibbon = () => {
    return (
        <div className={styles['main-ribbon']}>
            <div className={styles.BrandRibbon} >
                <ul className={styles.listItems}>
                    <li><MdStarBorderPurple500 />Hot Fashion</li>

                    <li><MdStarBorderPurple500 />Unique Design</li>

                    <li><MdStarBorderPurple500 />Hot Fashion</li>

                    <li><MdStarBorderPurple500 />Unique Design</li>
                    <li><MdStarBorderPurple500 />Hot Fashion</li>


                </ul>
            </div>
            <div className={styles.BrandRibbon2} >
                <ul className={styles.listItems}>
                    <li><MdStarBorderPurple500 />Hot Fashion</li>

                    <li><MdStarBorderPurple500 />Unique Design</li>

                    <li><MdStarBorderPurple500 />Hot Fashion</li>

                    <li><MdStarBorderPurple500 />Unique Design</li>
                    <li><MdStarBorderPurple500 />Hot Fashion</li>


                </ul>
            </div>
        </div>
    )
}

export default BrandRibbon
