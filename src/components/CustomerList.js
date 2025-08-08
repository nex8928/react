import React from 'react';

function CustomerList({ customers, onAdd, onEdit, onDelete, onShow }) {
  return (
    <div className="customer-list">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 20px', background: '#34495e' }}>
        <h2 style={{ margin: 0, color: 'white' }}>Customers List</h2>
        <button className="btn btn-primary" onClick={onAdd}>
          Create New Customer
        </button>
      </div>
      
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.id}</td>
              <td>{customer.firstName}</td>
              <td>{customer.lastName}</td>
              <td>{customer.email}</td>
              <td>
                <div className="actions">
                  <button 
                    className="btn btn-show"
                    onClick={() => onShow(customer)}
                  >
                    Show
                  </button>
                  <button 
                    className="btn btn-edit"
                    onClick={() => onEdit(customer)}
                  >
                    Edit
                  </button>
                  <button 
                    className="btn btn-delete"
                    onClick={() => onDelete(customer.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CustomerList;