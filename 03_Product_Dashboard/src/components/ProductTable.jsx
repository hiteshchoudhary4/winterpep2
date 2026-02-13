import React from 'react';

const ProductTable = ({ products, cart, onToggle }) => {
    return (
        <div className="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Product Name</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(product => {
                        const isInCart = cart.has(product.id);
                        return (
                            <tr key={product.id}>
                                <td className="product-name">{product.name}</td>
                                <td className="product-price">₹ {product.price.toLocaleString()}</td>
                                <td>
                                    <button
                                        className={`btn ${isInCart ? 'btn-remove' : 'btn-add'}`}
                                        onClick={() => onToggle(product.id)}
                                    >
                                        {isInCart ? 'Remove from Cart' : 'Add to Cart'}
                                    </button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default ProductTable;
