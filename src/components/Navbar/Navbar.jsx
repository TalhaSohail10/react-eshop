import React from 'react'
import Brand from '../Brand/Brand'

import styles from "./navbar.module.css";
import QtyBasket from '../QtyBasket/QtyBasket';
import { Link } from 'react-router-dom';
const Navbar = () => {
  return (
    <div className={styles.navbar}>
      <ul className={styles.navbarItems}>
        <li><Link to="/" >HOME</Link></li>
        <li > <Link to="/" >CLOTHES</Link></li>
      </ul>
      <Brand />

      <QtyBasket />


      {/* <div>4</div>
      <div>5</div>
      <div>6</div>
      <div>7</div>
      <div>8</div>
      <div>9</div>
      <div>10</div>
      <div>11</div>
      <div>12</div> */}
    </div>
  )
}

export default Navbar
