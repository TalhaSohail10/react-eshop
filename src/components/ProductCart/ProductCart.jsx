import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import styles from "./ProductCart.module.css"
import AddButton from '../AddToCartBtn/AddButton';
import { Link } from 'react-router-dom';

const ProductCart = (props) => {
    const { id, title, category, rating, price, image } = props.data
    return (
        <div key={id} className={styles.cartItem} >
            {/* cart : {`${id}, :=> ${title}, :=> ${category},  :=> ${rating},  :=> ${price}, :=> ${image}`} */}
            <Card style={{ width: '20rem', height: "auto" }}>
                <Card.Img variant="top" src={image} style={{ width: '15rem', height: '12.5rem', textAlign: 'center' }} />
                <Card.Body>
                    <Card.Title>{title}</Card.Title>
                    <Card.Text>
                        {category}
                    </Card.Text>
                    <Card.Text>
                        {rating.rating}
                    </Card.Text>
                    <Card.Text>
                        $ {price}
                    </Card.Text>
                    <div className='flex justify-between '>

                        <AddButton productId={id} product={props.data} />
                        <Link to={`/product/${id}`} state={{ product: props.data }} >
                            View Detail
                        </Link>

                    </div>
                </Card.Body>
            </Card>
        </div>
    )
}

export default ProductCart


