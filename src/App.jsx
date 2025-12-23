import React from 'react'
import Data from './components/Data'
import Home from './Pages/HomePage/Home'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import { Route, Routes } from 'react-router-dom'
import Cart from './Pages/Cart/Cart'
import ProductDetail from './Pages/ProductDetail/ProductDetail'
import ConnectB from './Pages/ConnectB/ConnectB'

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes >
        <Route path='/' element={<Home />} />
        <Route path='/cart' element={<Cart />}/>
        <Route path='/product/:id' element={<ProductDetail />}/>
        {/* <Route path='/product/:id' element={<Product />}  /> */}
        {/* <Route path='/connect' element={<ConnectB />}/> */}

      </Routes>
      <Footer />
    </div>
  )
}

export default App
