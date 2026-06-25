import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ShoppingBag, Trash2, Plus, Minus, CheckCircle, User } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function OrdersPOS() {
  // 1. States dynamic l-data jaya mn Laravel Backend
  const [dishes, setDishes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🚀 Dynamic states assigned for database active servers layer
  const [servers, setServers] = useState([]);
  const [selectedServer, setSelectedServer] = useState('');
  const [lastSavedOrder, setLastSavedOrder] = useState(null);

  // 2. Fetch data mn l-Backend API mlli t-7ell l-page
  useEffect(() => {
    const fetchData = async () => {
      try {
        const dishesResponse = await axios.get('http://localhost:8000/api/dishes');
        const categoriesResponse = await axios.get('http://localhost:8000/api/categories');
        const serversResponse = await axios.get('http://localhost:8000/api/servers'); // 🚀 Fetch servers table dynamic list
        
        setDishes(dishesResponse.data);
        setServers(serversResponse.data);
        
        if (Array.isArray(categoriesResponse.data)) {
          setCategories(categoriesResponse.data);
        } else if (categoriesResponse.data && Array.isArray(categoriesResponse.data.data)) {
          setCategories(categoriesResponse.data.data);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching dynamic data from backend:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // 3. Cart Functions Logic
  const addToCart = (dish) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === dish.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...dish, quantity: 1 }];
    });
  };

  const updateQuantity = (id, amount) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + amount;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // 4. Calcul totals
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = subtotal * 0.10; // 10% TVA standard
  const total = subtotal + tax;

  // 5. Trigger Native Print window for thermal receipt layout view
  const printReceipt = () => {
    setTimeout(() => {
      window.print();
    }, 500);
  };

  // 6. Send order payload to Laravel Backend database
  const handleCheckout = async () => {
    if (cart.length === 0) return;
    
    if (!selectedServer) {
      alert("Please select an active Waiter/Server profile template! 👤");
      return;
    }

    const orderPayload = {
      subtotal: parseFloat(subtotal.toFixed(2)),
      tax: parseFloat(tax.toFixed(2)),
      total: parseFloat(total.toFixed(2)),
      status: 'Pending',
      server_name: selectedServer, // 🚀 Dynamic mapping text constraints
      items: cart.map(item => ({
        id: item.id,
        quantity: item.quantity,
        price: parseFloat(Number(item.price).toFixed(2))
      }))
    };

    try {
      const response = await axios.post('http://localhost:8000/api/orders', orderPayload);
      
      // Save full context metrics locally to print ticket template before resetting state values
      const savedOrderInfo = {
        order_id: response.data?.order_id || 'N/A',
        server_name: selectedServer,
        date: new Date().toLocaleDateString('fr-FR'),
        time: new Date().toLocaleTimeString('fr-FR'),
        subtotal: subtotal,
        tax: tax,
        total: total,
        items: [...cart]
      };

      setLastSavedOrder(savedOrderInfo);
      setCart([]); // Clean shopping container arrays
      
      // Trigger execution frame rendering layout
      printReceipt();

    } catch (error) {
      console.error("Full Backend Validation Error Dump:", error.response?.data);
      alert(`Oups! Backend error: ${error.response?.data?.message || 'Check database constraints f console'}`);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-[#121212] text-white overflow-hidden">
      
      {/* 🧾 SECTION PRINT: (Hidden from standard screen monitoring UI view - triggers only on @media print frame) */}
      <div className="hidden print:block print:p-4 text-black bg-white w-80 font-mono text-sm leading-tight">
        <div className="text-center mb-4 border-b border-dashed border-black pb-2">
          <h2 className="text-xl font-bold uppercase">RestoManage</h2>
          <p className="text-xs">Agadir Branch Center</p>
          <p className="text-xs">Tel: +212 500-000000</p>
        </div>

        {/* Ticket Header Metadata */}
        <div className="mb-3 space-y-0.5 text-xs">
          <div><strong>Order ID:</strong> #{lastSavedOrder?.order_id}</div>
          <div><strong>Date:</strong> {lastSavedOrder?.date} | {lastSavedOrder?.time}</div>
          <div><strong>Server:</strong> {lastSavedOrder?.server_name}</div>
        </div>

        {/* Invoice Grid Details List */}
        <table className="w-full text-left mb-3 border-b border-dashed border-black pb-2 text-xs">
          <thead>
            <tr className="border-b border-black">
              <th className="pb-1">Item</th>
              <th className="text-center pb-1">Qty</th>
              <th className="text-right pb-1">Price</th>
            </tr>
          </thead>
          <tbody>
            {lastSavedOrder?.items.map((item, idx) => (
              <tr key={idx} className="align-top">
                <td className="py-1 max-w-[140px] truncate">{item.name}</td>
                <td className="text-center py-1">{item.quantity}</td>
                <td className="text-right py-1">${(item.price * item.quantity).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Invoice Summary Calculations */}
        <div className="space-y-1 text-xs border-b border-dashed border-black pb-2">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span>${lastSavedOrder?.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax (10%):</span>
            <span>${lastSavedOrder?.tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-sm pt-1">
            <span>TOTAL:</span>
            <span>${lastSavedOrder?.total.toFixed(2)}</span>
          </div>
        </div>

        <div className="text-center mt-4 text-xs font-bold">
          <p>Thank You For Your Visit! ❤️</p>
          <p className="text-[10px] font-normal text-gray-500 mt-1">POS system compiled clean</p>
        </div>
      </div>

      {/* 💻 LEFT SIDE: Menu Management Grid Layout View (Hidden on print) */}
      <div className="flex-1 p-6 overflow-y-auto h-full lg:w-2/3 print:hidden">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">Live Orders POS</h1>
            <p className="text-sm text-neutral-400">Select products to add to current ticket</p>
          </div>
        </div>

        {/* Categories Tabs Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              selectedCategory === 'All'
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20'
                : 'bg-[#1f1f1f] text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            All Items
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.name)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                selectedCategory === cat.name
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20'
                  : 'bg-[#1f1f1f] text-neutral-400 hover:text-white border border-neutral-800'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Dishes Grid Content */}
        {loading ? (
          <div className="text-neutral-400 text-center py-20 font-medium">
            Connecting to Laravel API database...
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {dishes
              .filter(dish => selectedCategory === 'All' || dish.category?.name === selectedCategory)
              .map((dish) => (
                <div 
                  key={dish.id} 
                  onClick={() => dish.status === 'Available' && addToCart(dish)}
                  className={`group bg-[#1f1f1f] p-4 rounded-2xl border border-neutral-800 hover:border-orange-500/50 cursor-pointer transition-all duration-300 ${
                    dish.status !== 'Available' ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <div className="relative h-32 w-full overflow-hidden rounded-xl mb-3">
                    <img src={dish.image} alt={dish.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    {dish.status !== 'Available' && (
                      <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-md font-medium">
                        Out of Stock
                      </span>
                    )}
                  </div>
                  <h3 className="text-white font-semibold text-base mb-1 truncate">{dish.name}</h3>
                  <p className="text-orange-500 font-bold font-mono">${Number(dish.price).toFixed(2)}</p>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* 🛒 RIGHT SIDE: Interactive Cart Panel (Hidden on print) */}
      <div className="w-full lg:w-96 bg-[#171717] border-t lg:border-t-0 lg:border-l border-neutral-800 flex flex-col h-full print:hidden">
        <div className="p-4 border-b border-neutral-800 flex items-center gap-2">
          <ShoppingBag className="text-orange-500 w-5 h-5" />
          <h2 className="text-lg font-bold">Current Order</h2>
          <span className="ml-auto bg-neutral-800 text-neutral-300 text-xs px-2 py-1 rounded-full font-mono">
            {cart.reduce((sum, item) => sum + item.quantity, 0)} items
          </span>
        </div>

        {/* 👤 Dynamic Select Server Dropdown UI Layer Component - MZYED FIH PART DIAL "MANAGE SERVERS" */}
        <div className="p-4 bg-[#1a1a1a] border-b border-neutral-800 flex items-center gap-2">
          <User className="text-neutral-400 w-4 h-4" />
          <div className="flex-1">
            {/* Hna 9tarna n-khdm b div w n7eto fih label w select bach nkmlo l-style */}
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm text-neutral-400">Assign Active Server</label>
              {/* Link l page "Manage Servers" */}
              <Link to="/servers" className="text-xs text-orange-500 hover:underline">
                Manage Servers
              </Link>
            </div>
            <select
              value={selectedServer}
              onChange={(e) => setSelectedServer(e.target.value)}
              className="w-full bg-[#262626] border border-neutral-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500 transition cursor-pointer"
            >
              <option value="">-- Select Server --</option>
              {servers.map((server) => (
                <option key={server.id} value={server.name}>
                  {server.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Cart items listing display */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-neutral-500 p-6">
              <ShoppingBag className="w-12 h-12 mb-2 stroke-1" />
              <p className="text-sm">Cart is empty.<br />Click on dishes to add them.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex items-center gap-3 bg-[#1f1f1f] p-3 rounded-xl border border-neutral-800">
                <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-white truncate">{item.name}</h4>
                  <p className="text-xs text-orange-500 font-mono">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-2 bg-neutral-800 rounded-lg p-1">
                  <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-neutral-700 rounded text-neutral-400 hover:text-white transition">
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-xs font-mono w-4 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-neutral-700 rounded text-neutral-400 hover:text-white transition">
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="p-1 text-neutral-500 hover:text-red-400 transition">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Calculations panel summary */}
        <div className="p-4 bg-[#1f1f1f] border-t border-neutral-800 space-y-2">
          <div className="flex justify-between text-sm text-neutral-400">
            <span>Subtotal</span>
            <span className="font-mono">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-neutral-400">
            <span>Tax (10%)</span>
            <span className="font-mono">${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-neutral-800">
            <span>Total Amount</span>
            <span className="text-orange-500 font-mono">${total.toFixed(2)}</span>
          </div>
          
          {/* Checkout button trigger integration */}
          <button 
            disabled={cart.length === 0}
            onClick={handleCheckout}
            className="w-full mt-4 bg-orange-500 hover:bg-orange-600 disabled:bg-neutral-800 disabled:text-neutral-600 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-lg shadow-orange-500/10"
          >
            <CheckCircle className="w-5 h-5" />
            Place Order & Print Receipt
          </button>
        </div>
      </div>

    </div>
  );
}