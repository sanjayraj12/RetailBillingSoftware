import React from 'react'
import './Item.css' 
import { useContext } from 'react'
import { AppContext } from '../../Context/AppContext.jsx'


function Item({itemName, itemPrice, itemImage, itemId}) {
const {addtoCart}=useContext(AppContext);
const handleAddToCart=()=>
{
    addtoCart({
        name:itemName,
        price:itemPrice,
        quantity:1,
        itemId:itemId
    })
}

    return (
        <div className="p-3 bg-dark rounded shadow-sm h-100 d-flex-items-center item-card">
            <div style={{position:'relative',marginRight:'15px'}}>
                <img src={itemImage} alt={itemName} className="item-image"/>
            </div>

            <div className="flex-grow-1 ms-2">
                <h6 className="mb-1 text-light"> {itemName}</h6>
                <p className="mb-1 text-light"> Price: ${itemPrice}</p>
            </div>
            <div className="d-flex justify-content-between align-items-center ms-3" style={{height:'100%'}}>
                <i className="bi bi-cart-plus fs-4 text-warning"></i>
                <button className="btn btn-success btn-sm" onClick={handleAddToCart}></button>  
                
            </div>
        </div>
    )
}

export default Item
