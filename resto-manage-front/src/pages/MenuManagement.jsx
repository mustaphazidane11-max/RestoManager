import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Upload, Link, Check, FolderOpen, X, Trash2, Edit2, RefreshCw } from 'lucide-react';

export default function MenuManagement() {
  // --- States dial l-Form Menu ---
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [categoryId, setCategoryId] = useState(''); 
  const [imageType, setImageType] = useState('url'); 
  const [imageUrl, setImageUrl] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [stockStatus, setStockStatus] = useState('Available');

  // --- Tracking Editing Mode for Dishes ---
  const [editingDishId, setEditingDishId] = useState(null);

  // --- States dial Global Data ---
  const [dishes, setDishes] = useState([]);
  const [categories, setCategories] = useState([]); 
  const [loading, setLoading] = useState(true);

  // --- States dial l-Modal POP-UP Categories ---
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');

  // 1. Fetch data complet (Dishes + Categories)
  const fetchData = async () => {
    try {
      setLoading(true);
      const resDishes = await axios.get('http://localhost:8000/api/dishes');
      setDishes(resDishes.data);

      const resCats = await axios.get('http://localhost:8000/api/categories');
      if (Array.isArray(resCats.data)) {
        setCategories(resCats.data);
      } else if (resCats.data && Array.isArray(resCats.data.data)) {
        setCategories(resCats.data.data);
      }
      setLoading(false);
    } catch (error) {
      console.error("Error loading system database:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 2. Submit Create OR Update Dish logic
  const handleDishSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('price', price);
    formData.append('category_id', categoryId); 
    formData.append('status', stockStatus);

    if (imageType === 'url') {
      formData.append('image', imageUrl);
    } else if (imageType === 'local' && imageFile) {
      formData.append('image', imageFile);
    }

    try {
      if (editingDishId) {
        // 🟡 UPDATE Mode
        // Laravel sometimes requires _method=PUT when dealing with FormData
        formData.append('_method', 'PUT');
        await axios.post(`http://localhost:8000/api/dishes/${editingDishId}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        alert("Dish item updated successfully! 🔄");
        setEditingDishId(null);
      } else {
        // 🟢 CREATE Mode
        await axios.post('http://localhost:8000/api/dishes', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        alert("Dish item saved perfectly! 🍳");
      }

      // Reset Form State
      setName(''); setPrice(''); setCategoryId(''); setImageUrl(''); setImageFile(null); setStockStatus('Available');
      fetchData();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Error processing dish request.");
    }
  };

  // 🔴 DELETE Dish logic direct mn l-card
  const handleDeleteDish = async (id) => {
    if (!confirm("Are you sure you want to delete this dish item?")) return;
    try {
      await axios.delete(`http://localhost:8000/api/dishes/${id}`);
      fetchData();
    } catch (error) {
      alert("Error deleting dish item.");
    }
  };

  // 🟡 Activate Edit Mode (Load dish data into input fields)
  const handleEditClick = (dish) => {
    setEditingDishId(dish.id);
    setName(dish.name);
    setPrice(dish.price);
    setCategoryId(dish.category_id || '');
    setStockStatus(dish.status || 'Available');
    if (dish.image && dish.image.startsWith('http')) {
      setImageType('url');
      setImageUrl(dish.image);
    } else {
      setImageType('local');
    }
    // Scroll window smoothly to form on top for mobile/small viewports
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cancel Edit state trigger
  const cancelEdit = () => {
    setEditingDishId(null);
    setName(''); setPrice(''); setCategoryId(''); setImageUrl(''); setImageFile(null); setStockStatus('Available');
  };

  // 🟢 Create Category (Inside Modal)
  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    try {
      await axios.post('http://localhost:8000/api/categories', { name: newCategoryName });
      setNewCategoryName('');
      const resCats = await axios.get('http://localhost:8000/api/categories');
      if (Array.isArray(resCats.data)) setCategories(resCats.data);
      else if (resCats.data && Array.isArray(resCats.data.data)) setCategories(resCats.data.data);
    } catch (error) {
      alert("Error creating category.");
    }
  };

  return (
    <div className="p-6 bg-[#121212] min-h-screen text-white flex flex-col lg:flex-row gap-6 relative">
      
      {/* 🛠️ LEFT SIDE: FORM CREATE / UPDATE DISH */}
      <div className="w-full lg:w-1/3 bg-[#1f1f1f] p-6 rounded-2xl border border-neutral-800 h-fit sticky top-6">
        <h2 className={`text-xl font-bold mb-4 flex items-center gap-2 ${editingDishId ? 'text-amber-500' : 'text-orange-500'}`}>
          {editingDishId ? <RefreshCw className="w-5 h-5 animate-spin-slow" /> : <Plus className="w-5 h-5" />}
          {editingDishId ? 'Update Menu Item' : 'Add New Dish Item'}
        </h2>
        
        <form onSubmit={handleDishSubmit} className="space-y-4">
          {/* Dish Name */}
          <div>
            <label className="block text-xs text-neutral-400 font-medium mb-1">Dish Name</label>
            <input 
              type="text" value={name} onChange={(e) => setName(e.target.value)} required 
              className="w-full bg-[#171717] border border-neutral-800 rounded-xl px-4 py-2.5 text-white focus:border-orange-500 outline-none transition"
              placeholder="e.g. Classic Burger"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-xs text-neutral-400 font-medium mb-1">Price ($)</label>
            <input 
              type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required 
              className="w-full bg-[#171717] border border-neutral-800 rounded-xl px-4 py-2.5 text-white focus:border-orange-500 outline-none transition"
              placeholder="10.00"
            />
          </div>

          {/* Category SELECT Box */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs text-neutral-400 font-medium">Category</label>
              <button 
                type="button" 
                onClick={() => setIsCategoryModalOpen(true)}
                className="text-xs text-orange-500 hover:underline flex items-center gap-1 font-semibold"
              >
                <FolderOpen className="w-3 h-3" /> Manage Categories
              </button>
            </div>
            <select 
              value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required
              className="w-full bg-[#171717] border border-neutral-800 rounded-xl px-4 py-2.5 text-white focus:border-orange-500 outline-none transition cursor-pointer"
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          {/* Image Source Toggles */}
          <div>
            <label className="block text-xs text-neutral-400 font-medium mb-2">Image Source</label>
            <div className="flex gap-2">
              <button 
                type="button" onClick={() => setImageType('url')}
                className={`flex-1 py-2 rounded-xl border text-xs font-semibold transition flex items-center justify-center gap-1 ${imageType === 'url' ? 'bg-orange-500/10 border-orange-500 text-orange-500' : 'bg-[#171717] border-neutral-800 text-neutral-400'}`}
              >
                <Link className="w-3.5 h-3.5" /> Web Image URL
              </button>
              <button 
                type="button" onClick={() => setImageType('local')}
                className={`flex-1 py-2 rounded-xl border text-xs font-semibold transition flex items-center justify-center gap-1 ${imageType === 'local' ? 'bg-orange-500/10 border-orange-500 text-orange-500' : 'bg-[#171717] border-neutral-800 text-neutral-400'}`}
              >
                <Upload className="w-3.5 h-3.5" /> Upload Local
              </button>
            </div>
          </div>

          {/* Image Inputs */}
          {imageType === 'url' ? (
            <div>
              <label className="block text-xs text-neutral-400 font-medium mb-1">Paste Image URL</label>
              <input 
                type="text" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)}
                className="w-full bg-[#171717] border border-neutral-800 rounded-xl px-4 py-2.5 text-white focus:border-orange-500 outline-none transition"
                placeholder="https://images.unsplash.com/..."
              />
            </div>
          ) : (
            <div>
              <label className="block text-xs text-neutral-400 font-medium mb-1">Choose local image from PC</label>
              <input 
                type="file" onChange={(e) => setImageFile(e.target.files[0])}
                className="w-full bg-[#171717] border border-neutral-800 rounded-xl px-4 py-2 text-xs text-neutral-400 file:bg-neutral-800 file:text-white file:border-0 file:px-3 file:py-1 file:rounded-lg file:mr-3 file:cursor-pointer"
              />
            </div>
          )}

          {/* Stock Status */}
          <div>
            <label className="block text-xs text-neutral-400 font-medium mb-1">Status Stock</label>
            <select 
              value={stockStatus} onChange={(e) => setStockStatus(e.target.value)}
              className="w-full bg-[#171717] border border-neutral-800 rounded-xl px-4 py-2.5 text-white focus:border-orange-500 outline-none transition cursor-pointer"
            >
              <option value="Available">Available</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>
          </div>

          {/* Action Buttons inside Form */}
          <div className="flex flex-col gap-2 pt-2">
            <button type="submit" className={`w-full font-semibold py-3 rounded-xl transition flex items-center justify-center gap-2 ${editingDishId ? 'bg-amber-500 hover:bg-amber-600 text-neutral-900' : 'bg-orange-500 hover:bg-orange-600 text-white'}`}>
              <Check className="w-4 h-4" /> {editingDishId ? 'Save Updates' : 'Create Item'}
            </button>
            {editingDishId && (
              <button type="button" onClick={cancelEdit} className="w-full bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-medium py-2 rounded-xl text-xs transition">
                Cancel Editing
              </button>
            )}
          </div>
        </form>
      </div>

      {/* 🖥️ RIGHT SIDE: TOTAL PREVIEW ITEMS LIST WITH LIVE CRUD CONTROLS */}
      <div className="flex-1 bg-[#1f1f1f] p-6 rounded-2xl border border-neutral-800 h-fit">
        <h2 className="text-xl font-bold mb-4">Total Menu Items ({dishes.length})</h2>
        {loading ? (
          <div className="text-neutral-400 text-center py-12">Loading dishes database...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {dishes.map((dish) => (
              <div key={dish.id} className="bg-[#171717] rounded-xl overflow-hidden border border-neutral-800 relative group flex flex-col justify-between">
                <div>
                  <div className="relative overflow-hidden">
                    <img 
                      src={dish.image} 
                      alt={dish.name} 
                      className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500'; }}
                    />
                    {dish.status === 'Out of Stock' && (
                      <span className="absolute top-2 left-2 bg-red-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-md uppercase">
                        Sold Out
                      </span>
                    )}
                  </div>
                  <div className="p-3">
                    <h3 className="font-bold text-sm truncate text-neutral-100">{dish.name}</h3>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-orange-500 text-sm font-mono font-bold">${Number(dish.price).toFixed(2)}</span>
                      <span className="text-[10px] text-neutral-400 bg-neutral-800/80 px-2 py-0.5 rounded-md font-semibold uppercase">
                        {dish.category?.name || 'Uncategorized'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 🔥 🔥 NEW ACTION CONTROLS ON EACH CARD (EDIT / DELETE) */}
                <div className="px-3 pb-3 pt-1 border-t border-neutral-800/40 flex gap-2">
                  <button 
                    onClick={() => handleEditClick(dish)}
                    className="flex-1 bg-neutral-800 hover:bg-amber-500/10 hover:text-amber-500 text-neutral-300 text-xs py-1.5 rounded-lg font-medium transition flex items-center justify-center gap-1"
                  >
                    <Edit2 className="w-3 h-3" /> Edit
                  </button>
                  <button 
                    onClick={() => handleDeleteDish(dish.id)}
                    className="flex-1 bg-neutral-800 hover:bg-red-500/10 hover:text-red-400 text-neutral-400 text-xs py-1.5 rounded-lg font-medium transition flex items-center justify-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" /> Delete
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      {/* Categories Simple Modal Pop-up */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#1f1f1f] border border-neutral-800 rounded-2xl w-full max-w-md p-6 relative shadow-2xl">
            <button onClick={() => setIsCategoryModalOpen(false)} className="absolute top-4 right-4 text-neutral-400 hover:text-white"><X className="w-5 h-5" /></button>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><FolderOpen className="text-orange-500 w-5 h-5" /> Quick Add Category</h3>
            <form onSubmit={handleAddCategory} className="flex gap-2 mb-2">
              <input type="text" value={newCategoryName} onChange={(e) => setNewCategoryName(e.target.value)} placeholder="Category Name" className="flex-1 bg-[#171717] border border-neutral-800 rounded-xl px-4 py-2 text-sm text-white focus:border-orange-500 outline-none" required />
              <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 rounded-xl text-sm transition"><Plus className="w-4 h-4" /> Add</button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}