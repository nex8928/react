import React from 'react';

function CustomerDetails({ customer, onBack }) {
  if (!customer) return null;

  // Mock account details - in a real app, this would come from an API
  const accountDetails = {
    accountNumber: `ACC${customer.id.toString().padStart(6, '0')}`,
    accountType: 'Savings',
    balance: (Math.random() * 50000 + 1000).toFixed(2),
    openDate: '2023-01-15',
    status: 'Active',
    branch: 'Main Branch',
    phone: '+1-555-' + Math.floor(Math.random() * 9000 + 1000),
    address: '123 Main St, City, State 12345'
  };

  return (
    <div>
      <div className="customer-details">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3>Customer Details</h3>
          <button className="btn btn-cancel" onClick={onBack}>
            Back to List
          </button>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">Customer ID:</span>
          <span className="detail-value">{customer.id}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">First Name:</span>
          <span className="detail-value">{customer.firstName}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">Last Name:</span>
          <span className="detail-value">{customer.lastName}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">Email:</span>
          <span className="detail-value">{customer.email}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">Phone:</span>
          <span className="detail-value">{accountDetails.phone}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">Address:</span>
          <span className="detail-value">{accountDetails.address}</span>
        </div>
      </div>

      <div className="customer-details">
        <h3>Account Information</h3>
        
        <div className="detail-item">
          <span className="detail-label">Account Number:</span>
          <span className="detail-value">{accountDetails.accountNumber}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">Account Type:</span>
          <span className="detail-value">{accountDetails.accountType}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">Balance:</span>
          <span className="detail-value">${accountDetails.balance}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">Open Date:</span>
          <span className="detail-value">{accountDetails.openDate}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">Status:</span>
          <span className="detail-value">{accountDetails.status}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-label">Branch:</span>
          <span className="detail-value">{accountDetails.branch}</span>
        </div>
      </div>
    </div>
  );
}

export default CustomerDetails;