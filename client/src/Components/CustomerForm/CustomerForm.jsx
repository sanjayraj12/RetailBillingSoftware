import React from 'react'
import './CustomerForm.css'

function CustomerForm({ customerName, setCustomerName, customerNumber, setCustomerNumber }) {
  return (
    <div className='p-1'>

      <div className="mt-0">
        <div className="d-flex align-items-center gap-2">
          <label htmlFor='customerName' className="col-4"> Customer Name</label>

          <input
            type="text"
            className="form-control form-control-sm"
            id="customerName"
            value={customerName}
            onChange={(e)=> setCustomerName(e.target.value)}
          />
        </div>
      </div>

      <div className="mb-4">
        <div className="d-flex align-items-center gap-2">
          <label htmlFor='customerNumber' className="col-4"> Customer Number</label>

          <input
            type="text"
            className="form-control form-control-sm"
            id="customerNumber"
            value={customerNumber}
            onChange={(e)=> setCustomerNumber(e.target.value)}
          />
        </div>
      </div>

    </div>
  )
}

export default CustomerForm
