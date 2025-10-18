import { useEffect, useState } from 'react';
import { invoiceAPI } from '../api/api';

const Invoices = () => {
  const [invoices, setInvoices] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ contractId: '', amount: '', dueDate: '' });

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      const response = await invoiceAPI.getAll();
      setInvoices(response.data);
    } catch (error) {
      console.error('Failed to fetch invoices', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await invoiceAPI.create(formData);
      setFormData({ contractId: '', amount: '', dueDate: '' });
      setShowForm(false);
      fetchInvoices();
    } catch (error) {
      console.error('Failed to create invoice', error);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Invoices</h1>
        <button onClick={() => setShowForm(true)} className="bg-blue-500 text-white px-4 py-2 rounded">Add Invoice</button>
      </div>
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6">
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="Contract ID" value={formData.contractId} onChange={(e) => setFormData({...formData, contractId: e.target.value})} className="border p-2" required />
            <input type="number" placeholder="Amount" value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} className="border p-2" required />
            <input type="date" placeholder="Due Date" value={formData.dueDate} onChange={(e) => setFormData({...formData, dueDate: e.target.value})} className="border p-2" required />
          </div>
          <div className="mt-4">
            <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded mr-2">Save</button>
            <button onClick={() => setShowForm(false)} className="bg-gray-500 text-white px-4 py-2 rounded">Cancel</button>
          </div>
        </form>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {invoices.map((invoice) => (
          <div key={invoice.id} className="bg-white p-4 rounded shadow">
            <h3 className="text-lg font-semibold">Invoice {invoice.id}</h3>
            <p>Contract: {invoice.contract.id}</p>
            <p>Amount: ${invoice.amount}</p>
            <p>Due Date: {new Date(invoice.dueDate).toLocaleDateString()}</p>
            <p>Status: {invoice.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Invoices;
