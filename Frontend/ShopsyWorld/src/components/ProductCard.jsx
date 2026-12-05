import React from 'react';

function ProductCard({ product, onAddToCart, onDeleteProduct }) {
    return (
        <div className="product-card">

            <div className="product-image-box">
                <img
                    src={product.image || 'https://placehold.co/300x250?text=No+Image'}
                    alt={product.name}
                    className="product-image"
                />
            </div>

            <div className="product-details">

                <span className="product-category">
                    {product.category}
                </span>

                <h5 className="product-name">
                    {product.name}
                </h5>

                <h4 className="product-price">
                    ₹{product.price}
                </h4>

                <p className="product-stock">
                    {product.stock > 0
                        ? `In Stock: ${product.stock}`
                        : 'Out of Stock'}
                </p>

                <button
                    className="add-cart-btn"
                    onClick={() => onAddToCart(product)}
                    disabled={product.stock <= 0}
                >
                    {product.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>

                {onDeleteProduct && (
                    <button
                        className="delete-product-btn"
                        onClick={() => onDeleteProduct(product._id)}
                    >
                        Delete Product
                    </button>
                )}

            </div>
        </div>
    );
}

export default ProductCard;