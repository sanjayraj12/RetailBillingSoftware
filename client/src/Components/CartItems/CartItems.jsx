import React, { useContext } from 'react'
import './CartItems.css'
import { AppContext } from '../../Context/AppContext'

function CartItems() {
    const { cartItems ,removeFromCart, updateQuantity } = useContext(AppContext)
    

    return (
        <div className="p-3 h-100 overflow-y-auto">
            {cartItems.length === 0 ? (
                <p className="text-center">No items in the cart</p>
            ) : (
                <div className="cart-items-lists">
                    {cartItems.map((item, index) => (
                        <div
                            key={index}
                            className="cart-item mb-3 p-3 bg-dark rounded"
                        >
                            <div className="d-flex justify-content-between align-items-center mb-2">
                                <h6 className="mb-0 text-white">{item.name}</h6>

                                <p className="mb-0 text-light">
                                    Qty: {item.quantity} × ₹{item.price} = ₹
                                    {item.quantity * item.price}
                                </p>
                            </div>

                            <div className="d-flex justify-content-between align-items-center">
                                <div className="d-flex align-items-center">
                                    <button
                                        className="btn btn-sm btn-secondary me-2"
                                        onClick={()=>{
                                            {updateQuantity(item.itemId,item.quantity -1)}
                                        }}
                                        disabled={item.quantity === 1}
                                    >
                                        <i className="bi bi-dash"></i>
                                    </button>

                                    <span className="text-white mx-2">
                                        {item.quantity}
                                    </span>

                                    <button className="btn btn-sm btn-secondary ms-2"
                                    onClick={()=>
                                        
                                            {updateQuantity(item.itemId,item.quantity +1)}
                                        }>
                                    
                                        <i className="bi bi-plus"></i>
                                    </button>

                                    <button
                                        className="btn btn-sm btn-danger"
                                        onClick={()=>
                                            removeFromCart(item.itemId)
                                        }
                                        style={{
                                            width: 'auto',
                                            height: '30px',
                                            marginLeft: '20px',
                                        }}
                                    >
                                        <i className="bi bi-trash"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default CartItems
