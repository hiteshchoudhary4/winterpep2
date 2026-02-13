import React, { useState } from 'react';
import ProductTable from './ProductTable';

const initialProducts = [
    { id: 1, name: "Mobile", price: 15000 },
    { id: 2, name: "Fridge", price: 10000 },
    { id: 3, name: "AC", price: 30000 },
    { id: 4, name: "Laptop", price: 45000 },
    { id: 5, name: "Microwave", price: 6000 }
];

const ProductDashboard = () => {
    const [products] = useState(initialProducts);
    const [cart, setCart] = useState(new Set()); // Store IDs of items in cart

    const toggleCart = (productId) => {
        setCart(prevCart => {
            const newCart = new Set(prevCart);
            if (newCart.has(productId)) {
                newCart.delete(productId);
            } else {
                newCart.add(productId);
            }
            return newCart;
        });
    };

    const calculateTotal = () => {
        let total = 0;
        cart.forEach(id => {
            const product = products.find(p => p.id === id);
            if (product) {
                total += product.price;
            }
        });
        return total;
    };

    return (
        <div className="dashboard-card">
            <header className="header">
                <h1>Product Dashboard</h1>
                <p>Manage your shopping cart dynamically</p>
            </header>

            <ProductTable
                products={products}
                cart={cart}
                onToggle={toggleCart}
            />

            <div className="total-section">
                <span className="total-label">Total Cart Value</span>
                <span className="total-amount">₹ {calculateTotal().toLocaleString()}</span>
            </div>
        </div>
    );
};

export default ProductDashboard;
