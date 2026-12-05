import React from 'react';

function Cart({ cart, setCart }) {

    const removeFromCart = (id) => {
        setCart(cart.filter(item => (item._id || item.id) !== id));
    };

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    return (
        <div className="container my-5">

            <h2 className="fw-bold mb-4">Shopping Cart</h2>

            {cart.length === 0 ? (
                <h5>Your cart is empty!</h5>
            ) : (
                <>
                    {cart.map(item => {
                        const itemId = item._id || item.id;

                        return (
                            <div className="card mb-3 p-3" key={itemId}>

                                <div className="d-flex align-items-center gap-4">

                                    <img
                                        src={item.image || 'https://placehold.co/150x150?text=No+Image'}
                                        alt={item.name}
                                        style={{
                                            width: '120px',
                                            height: '120px',
                                            objectFit: 'contain'
                                        }}
                                    />

                                    <div className="flex-grow-1">
                                        <h5>{item.name}</h5>
                                        <p>Price: ₹{item.price}</p>
                                        <p>Quantity: {item.quantity}</p>
                                        <p className="fw-bold">
                                            Subtotal: ₹{item.price * item.quantity}
                                        </p>
                                    </div>

                                    <button
                                        className="btn btn-danger"
                                        onClick={() => removeFromCart(itemId)}
                                    >
                                        Remove
                                    </button>
                                    

                                </div>
                                <br/>
                            </div>
                        );
                    })}
                    

                    <h4 className="text-primary mt-4">
                        Total: ₹{total}
                    </h4>
                </>
            )}
        </div>
    );
}

export default Cart;