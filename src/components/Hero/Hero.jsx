import React from 'react'
import styles from "./hero.module.css";
import hero_img from "../../assets/hero.png";
import BrandRibbon from '../BrandRibbon/BrandRibbon';
const Hero = () => {
    return (
        <>
            <div className={styles['hero-container']}>
                <h1>CLASSY FASHION</h1>
                <img src={hero_img} alt="Hero-Image" />
            </div>
            <BrandRibbon />
        </>
    )
}

export default Hero
