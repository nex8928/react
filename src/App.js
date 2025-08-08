import React, { useState } from 'react';
import CustomerList from './components/CustomerList';
import CustomerForm from './components/CustomerForm';
import CustomerDetails from './components/CustomerDetails';

const initialCustomers = [
  { id: 1, firstName: 'Sundari', lastName: 'Pichel', email: 'sundari.pichel@google.com' },
  { id: 2, firstName: 'Ajit', lastName: 'Naren', email: 'ajit.naren@microsoft.com' },
  { id: 3, firstName: 'Satya', lastName: 'Nadella', email: 'satya.nadella@microsoft.com' },
  { id: 4, firstName: 'Sundar', lastName: 'Brin', email: 'sundar.brin@google.com' },
  { id: 5, firstName: 'Larry', lastName: 'Page', email: 'larry.page@google.com' }
];

function App() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [currentView, setCurrentView] = useState('list');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [editingCustomer, setEditingCustomer] = useState(null);

  const handleAddCustomer = () => {
    setEditingCustomer(null);
    setCurrentView('form');
  };

  const handleEditCustomer = (customer) => {
    setEditingCustomer(customer);
    setCurrentView('form');
  };

  const handleDeleteCustomer = (customerId) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      setCustomers(customers.filter(c => c.id !== customerId));
    }
  };

  const handleShowCustomer = (customer) => {
    setSelectedCustomer(customer);
    setCurrentView('details');
  };

  const handleSaveCustomer = (customerData) => {
    if (editingCustomer) {
      // Update existing customer
      setCustomers(customers.map(c => 
        c.id === editingCustomer.id ? { ...customerData, id: editingCustomer.id } : c
      ));
    } else {
      // Add new customer
      const newCustomer = {
        ...customerData,
        id: Math.max(...customers.map(c => c.id)) + 1
      };
      setCustomers([...customers, newCustomer]);
    }
    setCurrentView('list');
    setEditingCustomer(null);
  };

  const handleCancel = () => {
    setCurrentView('list');
    setEditingCustomer(null);
    setSelectedCustomer(null);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>TopGuns Bank</h1>
        <p>Customer Management System</p>
      </div>

      {currentView === 'list' && (
        <CustomerList
          customers={customers}
          onAdd={handleAddCustomer}
          onEdit={handleEditCustomer}
          onDelete={handleDeleteCustomer}
          onShow={handleShowCustomer}
        />
      )}

      {currentView === 'form' && (
        <CustomerForm
          customer={editingCustomer}
          onSave={handleSaveCustomer}
          onCancel={handleCancel}
        />
      )}

      {currentView === 'details' && (
        <CustomerDetails
          customer={selectedCustomer}
          onBack={handleCancel}
        />
      )}
    </div>
  );
}

export default App;