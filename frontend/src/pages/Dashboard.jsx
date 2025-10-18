import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { dashboardAPI } from '../api/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [kpis, setKpis] = useState({});

  useEffect(() => {
    const fetchKPIs = async () => {
      try {
        const response = await dashboardAPI.getKPIs();
        setKpis(response.data);
      } catch (error) {
        console.error('Failed to fetch KPIs', error);
      }
    };
    fetchKPIs();
  }, []);

  if (!user) {
    return <div>Please log in</div>;
  }

  const chartData = [
    { name: 'Total Rent', value: kpis.totalRent || 0 },
    { name: 'Profitability', value: kpis.profitability || 0 },
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded">Logout</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-lg font-semibold">Total Rent</h3>
          <p className="text-2xl">${kpis.totalRent || 0}</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-lg font-semibold">Overdue Invoices</h3>
          <p className="text-2xl">{kpis.overdueInvoices || 0}</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-lg font-semibold">Expiring Contracts</h3>
          <p className="text-2xl">{kpis.expiringContracts || 0}</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-lg font-semibold">Profitability</h3>
          <p className="text-2xl">${kpis.profitability || 0}</p>
        </div>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-lg font-semibold mb-4">Financial Overview</h3>
        <BarChart width={600} height={300} data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="value" fill="#8884d8" />
        </BarChart>
      </div>
    </div>
  );
};

export default Dashboard;
