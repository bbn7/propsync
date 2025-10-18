import { useEffect, useState } from 'react';
import { propertyAPI } from '../api/api';

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', address: '', rent: '', size: '' });

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const response = await propertyAPI.getAll();
      setProperties(response.data);
    } catch (error) {
      console.error('Failed to fetch properties', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await propertyAPI.create(formData);
      setFormData({ name: '', address: '', rent: '', size: '' });
      setShowForm(false);
      fetchProperties();
    } catch (error) {
      console.error('Failed to create property', error);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Properties</h1>
        <button onClick={() => setShowForm(true)} className="bg-blue-500 text-white px-4 py-2 rounded">Add Property</button>
      </div>
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6">
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="border p-2" required />
            <input type="text" placeholder="Address" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} className="border p-2" required />
            <input type="number" placeholder="Rent" value={formData.rent} onChange={(e) => setFormData({...formData, rent: e.target.value})} className="border p-2" required />
            <input type="number" placeholder="Size (sq ft)" value={formData.size} onChange={(e) => setFormData({...formData, size: e.target.value})} className="border p-2" required />
          </div>
          <div className="mt-4">
            <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded mr-2">Save</button>
            <button onClick={() => setShowForm(false)} className="bg-gray-500 text-white px-4 py-2 rounded">Cancel</button>
          </div>
        </form>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {properties.map((property) => (
          <div key={property.id} className="bg-white p-4 rounded shadow">
            <h3 className="text-lg font-semibold">{property.name}</h3>
            <p>{property.address}</p>
            <p>Rent: ${property.rent}</p>
            <p>Size: {property.size} sq ft</p>
            <p>Status: {property.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Properties;
