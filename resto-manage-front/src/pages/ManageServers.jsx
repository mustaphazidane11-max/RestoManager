import React, { useState, useEffect } from 'react';

import axios from 'axios'; // Mouchkil kayna hna
import { UserPlus, Trash2, Users } from 'lucide-react';

export default function ManageServers() {
  const [servers, setServers] = useState([]);
  const [newName, setNewName] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchServers = async () => {
    try {
      const res = await axios.get('http://localhost:8000/api/servers');
      setServers(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchServers(); }, []);

  const handleAddServer = async (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    try {
      await axios.post('http://localhost:8000/api/servers', { name: newName });
      setNewName('');
      fetchServers();
    } catch (err) {
      alert(err.response?.data?.message || "Error adding server");
    }
  };

  const handleDeleteServer = async (id) => {
    if(!confirm("Are you sure you want to delete this server?")) return;
    try {
      await axios.delete(`http://localhost:8000/api/servers/${id}`);
      fetchServers();
    } catch (err) {
      alert("Error deleting database entry");
    }
  };

  return (
    <div className="p-6 bg-[#121212] text-white min-h-screen">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Form Card */}
        <div className="bg-[#1f1f1f] p-6 rounded-2xl border border-neutral-800">
          <div className="flex items-center gap-2 mb-4 text-orange-500">
            <UserPlus className="w-5 h-5" />
            <h2 className="text-xl font-bold">Add New Waiter / Server</h2>
          </div>
          <form onSubmit={handleAddServer} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-400 mb-2 uppercase">Full Name</label>
              <input 
                type="text" 
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Amine Resto"
                className="w-full bg-[#262626] border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 transition"
              />
            </div>
            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-xl transition shadow-lg shadow-orange-500/10">
              Save Server
            </button>
          </form>
        </div>

        {/* List Card */}
        <div className="bg-[#1f1f1f] p-6 rounded-2xl border border-neutral-800">
          <div className="flex items-center gap-2 mb-4">
            <Users className="text-orange-500 w-5 h-5" />
            <h2 className="text-xl font-bold">Active Servers ({servers.length})</h2>
          </div>
          
          {loading ? (
            <p className="text-neutral-500 text-sm">Loading database...</p>
          ) : (
            <div className="space-y-2">
              {servers.map((srv) => (
                <div key={srv.id} className="flex justify-between items-center bg-[#262626] p-3 rounded-xl border border-neutral-800/50">
                  <span className="text-sm font-medium">{srv.name}</span>
                  <button onClick={() => handleDeleteServer(srv.id)} className="text-neutral-500 hover:text-red-400 p-1 transition">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {servers.length === 0 && <p className="text-neutral-500 text-xs text-center py-6">No active servers found.</p>}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
