import { useEffect, useState } from 'react';
import { contractAPI, invoiceAPI } from '../api/api';
import { useAuth } from '../hooks/useAuth';

const TenantPortal = () => {
  const { user } = useAuth();
  const [contracts, setContracts] = useState([]);
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    if (user) {
      fetchTenantData();
    }
  }, [user]);

  const fetchTenantData = async () => {
    try {
      const contractResponse = await contractAPI.getAll();
      const invoiceResponse = await invoiceAPI.getAll();
      setContracts(contractResponse.data.filter(c => c.tenantId === user.id));
      setInvoices(invoiceResponse.data.filter(i => i.contract.tenantId === user.id));
    } catch (error) {
      console.error('Failed to fetch tenant data', error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Tenant Portal</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h2 className="text-2xl font-semibold mb-4">My Contracts</h2>
          {contracts.map((contract) => (
            <div key={contract.id} className="bg-white p-4 rounded shadow mb-4">
              <h3 className="text-lg font-semibold">Contract {contract.id}</h3>
              <p>Property: {contract.property.name}</p>
              <p>Annual Rent: ${contract.annualRent}</p>
              <p>Monthly Rent: ${contract.monthlyRent}</p>
              <p>Status: {contract.status}</p>
            </div>
          ))}
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-4">My Invoices</h2>
          {invoices.map((invoice) => (
            <div key={invoice.id} className="bg-white p-4 rounded shadow mb-4">
              <h3 className="text-lg font-semibold">Invoice {invoice.id}</h3>
              <p>Amount: ${invoice.amount}</p>
              <p>Due Date: {new Date(invoice.dueDate).toLocaleDateString()}</p>
              <p>Status: {invoice.status}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TenantPortal;
