import React, { useContext, useState } from 'react';
import { AppContext } from '../../Context/AppContext';
import DisplayCategory from '../../Components/DisplayCategory/DisplayCategory.jsx';
import DisplayItems from '../../Components/DisplayItems/DisplayItems.jsx';
import CustomerForm from '../../Components/CustomerForm/CustomerForm.jsx';
import CartItems from '../../Components/CartItems/CartItems.jsx';
import CartSummary from '../../Components/CartSummary/CartSummary.jsx';
import './Explore.css';

function Explore() {
  const { categories, cartItems } = useContext(AppContext);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [customerNumber, setCustomerNumber] = useState('');
  const [customerName, setCustomerName] = useState('');

  return (
    <div className='explore-container text-light d-flex' style={{height: '100vh'}}>
      
      {/* Left Column */}
      <div className='left-column d-flex flex-column border-end' style={{width: '30%', height: '100%'}}>
        
        <div className="first-row p-2" style={{overflowY: 'auto', flex: '1', borderBottom: '1px solid #000000ff'}}>
          <DisplayCategory 
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            categories={categories}
          />
        </div>

        <div className="second-row p-2" style={{overflowY: 'auto', flex: '2'}}>
          <DisplayItems selectedCategory={selectedCategory}/>
        </div>
      </div>

      {/* Right Column */}
      <div className='right-column d-flex flex-column ms-3' style={{width: '70%', height: '100%'}}>
        
        <div className="customer-form-container p-2" style={{height: '15%', borderBottom: '1px solid #000000ff'}}>
          <CustomerForm
            customerName={customerName}
            setCustomerName={setCustomerName}
            customerNumber={customerNumber}
            setCustomerNumber={setCustomerNumber}
          />
        </div>

        <div className='cart-items-container p-2' style={{height: '55%', overflowY: 'auto', borderBottom: '1px solid #000000ff'}}>
          <CartItems/>
        </div>

        <div className="cart-summary-container p-2" style={{height: '30%'}}>
          <CartSummary
            cartItems={cartItems}
            customerName={customerName}
            customerNumber={customerNumber}
          />
        </div>
      </div>
    </div>
  );
}

export default Explore;
