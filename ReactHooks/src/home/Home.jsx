import React, { useState } from 'react'
import './Home.css';

export default function Home() {

    const [productName, setProductName] = useState('');
    const [price, setPrice] = useState('');
    
    const handleAddToCart = (e) => {
        e.preventDefault();

        if (productName && price) {
            const newProduct = {
                id: Date.now(),
                name: productName,
                price: parseFloat(price),
            };

            console.log(newProduct);

            // Clear inputs after submit
            setProductName('');
            setPrice('');
        }
    }

    return (
        <div className="container">
            <h1>Add Product</h1>
            <form className="form" onSubmit={handleAddToCart}>
                
                <label htmlFor="productName">Product Name</label>
                <input 
                    type="text" 
                    value={productName} 
                    required
                    onChange={(e) => { 
                        setProductName(e.target.value);
                    }} 
                />

                <label htmlFor="price">Price</label>
                <input 
                    type="number" 
                    value={price} 
                    required
                    onChange={(e) => { 
                        setPrice(e.target.value);
                    }}
                />

                <button className='btn-submit' type="submit">
                    Add to Cart
                </button>

            </form>
        </div>
    )
}