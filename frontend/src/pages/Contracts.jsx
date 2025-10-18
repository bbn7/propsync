import { useEffect, useState } from 'react';
import { contractAPI } from '../api/api';

const Contracts = () => {
  const [contracts, setContracts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ tenantId: '', propertyId: '', startDate: '', endDate: '', annualRent: '' });

  useEffect(() => {
    fetchContracts();
  }, []);

  const fetchContracts = async () => {
    try {
      const response = await contractAPI.getAll();
      setContracts(response.data);
    } catch (error) {
      console.error('Failed to fetch contracts', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await contractAPI.create(formData);
      setFormData({ tenantId: '', propertyId: '', startDate: '', endDate: '', annualRent: '' });
      setShowForm(false);
      fetchContracts();
    } catch (error) {
      console.error('Failed to create contract', error);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Contracts</h1>
        <button onClick={() => setShowForm(true)} className="bg-blue-500 text-white px-4 py-2 rounded">Add Contract</button>
      </div>
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6">
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="Tenant ID" value={formData.tenantId} onChange={(e) => setFormData({...formData, tenantId: e.target.value})} className="border p-2" required />
            <input type="text" placeholder="Property ID" value={formData.propertyId} onChange={(e) => setFormData({...formData, propertyId: e.target.value})} className="border p-2" required />
            <input type="date" placeholder="Start Date" value={formData.startDate} onChange={(e) => setFormData({...formData, startDate: e.target.value})} className="border p-2" required />
            <input type="date" placeholder="End Date" value={formData.endDate} onChange={(e) => setFormData({...formData, endDate: e.target.value})} className="border p-2" required />
            <input type="number" placeholder="Annual Rent" value={formData.annualRent} onChange={(e) => setFormData({...formData, annualRent: e.target.value})} className="border p-2" required />
          </div>
          <div className="mt-4">
            <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded mr-2">Save</button>
            <button onClick={() => setShowForm(false)} className="bg-gray-500 text-white px-4 py-2 rounded">Cancel</button>
          </div>
        </form>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {contracts.map((contract) => (
          <div key={contract.id} className="bg-white p-4 rounded shadow">
            <h3 className="text-lg font-semibold">Contract {contract.id}</h3>
            <p>Tenant: {contract.tenant.name}</p>
            <p>Property: {contract.property.name}</p>
            <p>Annual Rent: ${contract.annualRent}</p>
            <p>Monthly Rent: ${contract.monthlyRent}</p>
            <p>Status: {contract.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Contracts;
