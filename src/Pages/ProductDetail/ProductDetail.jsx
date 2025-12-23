import React from 'react'
import { useLocation } from "react-router-dom";

const ProductDetail = () => {
  const { state } = useLocation();
  const product = state?.product;

  if (!product) {
    return <div>No product data found</div>;
  }

  return (
    <div className='grid grid-cols-2 items-center justify-center' style={{ padding: "20px", }}>
      <div className='felx justify-center bg-red-100 w-full items-center'>


        <h2>{product.title}</h2>

        <img
          src={product.image}
          alt={product.title}
          style={{ width: "200px", margin: "20px 0" }}
        />
      </div>
      <div>


        <h3>Price: ${product.price}</h3>

        <p><strong>Category:</strong> {product.category}</p>

        <p><strong>Description:</strong> {product.description}</p>

        <p>
          ⭐ Rating: {product.rating.rate} ({product.rating.count} reviews)
        </p>
      </div>
    </div>
  )
}

export default ProductDetail
