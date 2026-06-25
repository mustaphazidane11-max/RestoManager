import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash2, Edit2, Check, X, FolderOpen } from 'lucide-react';

export default function CategoriesManagement() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState(null);

  const fetchCategories = async () => {
    try {
      const res = await axios.get('http://localhost:8000/api/categories');
      
      // 💡 L-FIX L-KBIR HNA: Check-iw wach Laravel sift l-array f res.data aw wst res.data.data
      if (Array.isArray(res.data)) {
        setCategories(res.data);
      } else if (res.data && Array.isArray(res.data.data)) {
        setCategories(res.data.data);
      } else {
        setCategories([]);
      }
      
      setLoading(false);
    } catch (error) {
      console.error("Error fetching categories:", error);
      setLoading(false);
    }
  };

  useEffect(() => { 
    fetchCategories(); 
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        // Mode UPDATE
        const res = await axios.put(`http://localhost:8000/api/categories/${editingId}`, { name });
        alert(res.data.message || "Updated successfully!");
        setEditingId(null);
      } else {
        // Mode CREATE
        const res = await axios.post('http://localhost:8000/api/categories', { name });
        alert(res.data.message || "Created successfully!");
      }
      setName('');
      fetchCategories();
    } catch (error) {
      console.error(error);
      // Hna ghadi n-affichiw exact l-message d l-error dial l-backend badal dynamic standard string
      alert(error.response?.data?.message || "Error! Check if category name already exists.");
    }
  };

  const handleEdit = (cat) => {
    setEditingId(cat.id);
    setName(cat.name);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Wach sur bghiti t-delete-i had l-category? 🗑️")) {
      try {
        await axios.delete(`http://localhost:8000/api/categories/${id}`);
        alert("Deleted successfully!");
        fetchCategories();
      } catch (error) {
        alert(error.response?.data?.message || "Error deleting category.");
      }
    }
  };

  return (
    <div className="p-6 bg-[#121212] min-h-screen text-white flex flex-col md:flex-row gap-6">
      
      {/* FORM: Add/Edit Category */}
      <div className="w-full md:w-1/3 bg-[#1f1f1f] p-6 rounded-2xl border border-neutral-800 h-fit">
        <h2 className="text-xl font-bold mb-4 text-orange-500 flex items-center gap-2">
          <FolderOpen className="w-5 h-5" />
          {editingId ? "Edit Category" : "Add Category"}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-neutral-400 font-medium mb-1">Category Name</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
              className="w-full bg-[#171717] border border-neutral-800 rounded-xl px-4 py-2.5 text-white focus:border-orange-500 outline-none transition"
              placeholder="e.g. Tacos, Desserts"
            />
          </div>

          <div className="flex gap-2">
            <button type="submit" className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2.5 rounded-xl transition flex items-center justify-center gap-2">
              <Check className="w-4 h-4" /> {editingId ? "Save" : "Create"}
            </button>
            {editingId && (
              <button type="button" onClick={() => { setEditingId(null); setName(''); }} className="bg-neutral-800 hover:bg-neutral-700 text-neutral-400 px-4 rounded-xl">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </form>
      </div>

      {/* TABLE LIST */}
      <div className="flex-1 bg-[#1f1f1f] p-6 rounded-2xl border border-neutral-800">
        <h2 className="text-xl font-bold mb-4">Total Categories ({categories.length})</h2>
        {loading ? (
          <div className="text-neutral-400 text-center py-6">Loading categories...</div>
        ) : (
          <div className="space-y-2">
            {categories.length === 0 ? (
              <div className="text-neutral-500 text-center py-6 text-sm">No categories found in database.</div>
            ) : (
              categories.map((cat) => (
                <div key={cat.id} className="flex items-center justify-between bg-[#171717] p-4 rounded-xl border border-neutral-800 hover:border-neutral-700/50 transition">
                  <span className="font-semibold text-sm">{cat.name}</span>
                  <div className="space-x-2">
                    <button onClick={() => handleEdit(cat)} className="p-2 bg-neutral-800 text-neutral-400 rounded-lg hover:text-orange-500 transition">
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => handleDelete(cat.id)} className="p-2 bg-neutral-800 text-neutral-400 rounded-lg hover:text-red-400 transition">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

    </div>
  );
}