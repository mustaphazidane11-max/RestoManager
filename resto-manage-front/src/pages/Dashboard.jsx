import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { DollarSign, ShoppingBag, TrendingUp, Award, Users } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalRevenue: '0.00',
    totalOrders: 0,
    topDishes: []
  });
  const [serverStats, setServerStats] = useState([]); // 🚀 State dyal server stats
  const [loading, setLoading] = useState(true);

  // 🚀 Fetch metrics data mn Laravel dashboard endpoint with Authorization header
  useEffect(() => {
    const fetchStats = async () => {
      try {
        // 🚀 Get token from localStorage
        const token = localStorage.getItem('token');
        
        // 🚀 Configure headers with Authorization
        const config = {
          headers: { 
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        };

        // 🚀 Fetch main stats with token
        const response = await axios.get('http://localhost:8000/api/analytics/stats', config);
        setStats(response.data);
        
        // 🚀 Fetch server statistics with token (Endpoint mzyed)
        const serverResponse = await axios.get('http://localhost:8000/api/server-stats', config);
        setServerStats(serverResponse.data);
        
        setLoading(false);
      } catch (error) {
        console.error("Error loading analytics:", error);
        // 🚀 If unauthorized, redirect to login
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          window.location.href = '/login';
        }
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="p-6 bg-[#121212] min-h-screen text-white">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Dashboard Overview</h1>
        <p className="text-sm text-neutral-400">Real-time dynamic business performance statistics</p>
      </div>

      {loading ? (
        <div className="text-neutral-400 font-medium py-10">Calculating active business database...</div>
      ) : (
        <>
          {/* 🔥 Top Cards Statistics Widgets - Back to 3 columns clean layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            
            {/* Card 1: Total Revenue */}
            <div className="bg-[#1f1f1f] p-6 rounded-2xl border border-neutral-800 flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-400 font-medium mb-1">Total Revenue</p>
                <h3 className="text-3xl font-bold font-mono text-orange-500">${stats.totalRevenue}</h3>
              </div>
              <div className="bg-orange-500/10 p-3 rounded-xl text-orange-500">
                <DollarSign className="w-6 h-6" />
              </div>
            </div>

            {/* Card 2: Total Orders */}
            <div className="bg-[#1f1f1f] p-6 rounded-2xl border border-neutral-800 flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-400 font-medium mb-1">Total Orders Placed</p>
                <h3 className="text-3xl font-bold font-mono text-blue-400">{stats.totalOrders}</h3>
              </div>
              <div className="bg-blue-400/10 p-3 rounded-xl text-blue-400">
                <ShoppingBag className="w-6 h-6" />
              </div>
            </div>

            {/* Card 3: Performance rate */}
            <div className="bg-[#1f1f1f] p-6 rounded-2xl border border-neutral-800 flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-400 font-medium mb-1">Store Status</p>
                <h3 className="text-xl font-bold text-green-400">Active Live</h3>
              </div>
              <div className="bg-green-400/10 p-3 rounded-xl text-green-400">
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>

          </div>

          {/* 🚀 SECTION 1: Server Performance Stats - Layout Jdida */}
          <div className="bg-[#1f1f1f] p-6 rounded-2xl border border-neutral-800 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Users className="text-orange-500 w-5 h-5" />
              <h2 className="text-lg font-bold">Server Performance</h2>
            </div>

            {serverStats.length === 0 ? (
              <p className="text-sm text-neutral-500">No server data available yet.</p>
            ) : (
              <>
                {/* 🚀 Grid Layout Jdida b style mzyan */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {serverStats.map((stat) => (
                    <div key={stat.id} className="bg-neutral-900 p-4 rounded-lg border border-neutral-700 hover:border-orange-500/30 transition">
                      <h2 className="text-white font-bold text-lg mb-2">{stat.name}</h2>
                      <div className="space-y-1">
                        <p className="text-orange-500 text-sm">
                          <span className="text-neutral-400">Total Orders:</span> {stat.orders_count || 0}
                        </p>
                        <p className="text-green-500 text-sm">
                          <span className="text-neutral-400">Revenue:</span> ${stat.orders_sum_total_price || 0}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Section: Top Selling Products */}
          <div className="bg-[#1f1f1f] p-6 rounded-2xl border border-neutral-800">
            <div className="flex items-center gap-2 mb-4">
              <Award className="text-orange-500 w-5 h-5" />
              <h2 className="text-lg font-bold">Top Selling Items</h2>
            </div>

            {stats.topDishes.length === 0 ? (
              <p className="text-sm text-neutral-500">No transactions recorded yet.</p>
            ) : (
              <div className="space-y-4">
                {stats.topDishes.map((item, index) => (
                  <div key={index} className="flex items-center justify-between bg-[#171717] p-4 rounded-xl border border-neutral-800">
                    <div className="flex items-center gap-4">
                      <span className="font-mono font-bold text-neutral-500 text-sm">#0{index + 1}</span>
                      <img src={item.dish?.image} alt={item.dish?.name} className="w-12 h-12 object-cover rounded-lg" />
                      <div>
                        <h4 className="text-sm font-semibold text-white">{item.dish?.name}</h4>
                        <p className="text-xs text-neutral-400 font-mono">${Number(item.dish?.price).toFixed(2)} each</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="bg-orange-500/10 text-orange-500 text-xs px-3 py-1.5 rounded-full font-bold font-mono">
                        {item.total_qty} sold
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}