import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { useAuth } from '../App';

const Pharmacy = () => {
  const { isAuthenticated } = useAuth();
  
  // Reset all modals/states on mount
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [showCheckout, setShowCheckout] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [orderSuccess, setOrderSuccess] = useState('');
  const [orderId, setOrderId] = useState('');
  const [finalTotal, setFinalTotal] = useState(0);

  useEffect(() => {
    // Reset modals on page load
    setShowCheckout(false);
    setShowPayment(false);
    setOrderSuccess('');

    // Auto-add medicines from symptom checker URL param
    const urlParams = new URLSearchParams(window.location.search);
    const addIds = urlParams.get('add');
    if (addIds) {
      const ids = addIds.split(',').map(Number);
      ids.forEach(id => {
        const product = products.find(p => p.id === id);
        if (product && !cart.find(item => item.id === id)) {
          setCart(prev => [...prev, { ...product, quantity: 1 }]);
        }
      });
      // Clean URL
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const products = [
    {
      id: 1,
      name: 'Vitamin D3 5000IU',
      price: 19.99,
      description: 'Supports immune health & bone strength. AI recommended for low sun exposure.',
      image: '☀️',
      category: 'nutrients',
      aiRecommended: true
    },
    {
      id: 2,
      name: 'Whey Protein Isolate',
      price: 39.99,
      description: '25g protein per serving. Perfect for muscle recovery & daily nutrition.',
      image: '💪',
      category: 'fitness',
      aiRecommended: false
    },
    {
      id: 3,
      name: 'Multivitamin Complex',
      price: 24.99,
      description: 'Complete daily vitamins & minerals. Covers 100% RDA for essential nutrients.',
      image: '💊',
      category: 'nutrients',
      aiRecommended: true
    },
    {
      id: 4,
      name: 'Ibuprofen 200mg',
      price: 9.99,
      description: 'Fast pain relief for headaches & inflammation. 100 tablets.',
      image: '💝',
      category: 'medicines',
      aiRecommended: false
    },
    {
      id: 5,
      name: 'Omega-3 Fish Oil',
      price: 29.99,
      description: '1000mg EPA/DHA for heart & brain health. Supports cognitive function.',
      image: '🧠',
      category: 'nutrients',
      aiRecommended: true
    },
    {
      id: 6,
      name: 'Probiotic 50 Billion',
      price: 34.99,
      description: 'Gut health support with 15 strains. Improves digestion & immunity.',
      image: '🦠',
      category: 'nutrients',
      aiRecommended: false
    },
    {
      id: 7,
      name: 'Creatine Monohydrate',
      price: 28.99,
      description: '5g pure creatine for strength & performance gains.',
      image: '⚡',
      category: 'fitness',
      aiRecommended: false
    },
    {
      id: 8,
      name: 'BCAA Recovery',
      price: 22.99,
      description: 'Branched chain amino acids for muscle repair.',
      image: '🔥',
      category: 'fitness',
      aiRecommended: false
    },
    {
      id: 9,
      name: 'Paracetamol 500mg',
      price: 8.99,
      description: 'Fever reducer & pain reliever. 50 tablets.',
      image: '🌡️',
      category: 'medicines',
      aiRecommended: false
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart(cart.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  const checkout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    setShowCheckout(true);
  };

  const submitOrder = (e) => {
    e.preventDefault();
    console.log('✅ Confirm Order clicked');
    console.log('Checkout form values:', { name, mobile, email, address, city, zip, products: cart, total: cartTotal });
    if (!name || !mobile || !email || !address || !city || !zip) {
      alert('Please fill all fields');
      return;
    }
    setShowPayment(true);
    setShowCheckout(false);
  };

  const completePayment = () => {
    (async () => {
      try {
        console.log('🔥 Payment Done clicked');
        const token = localStorage.getItem('token');

        const payload = {
          customerName: name,
          fullName: name,
          email,
          phone: mobile,
          address,
          city,
          state: '',
          pincode: zip,
          deliveryAddress: {
            street: address,
            city,
            state: '',
            postalCode: zip,
            country: ''
          },
          products: cart.map(item => ({ productId: item.id || null, name: item.name, price: item.price, quantity: item.quantity })),
          paymentMethod: 'upi',
          totalAmount: cartTotal
        };

        console.log('Order payload:', payload);

        // NOTE: server.js mounts order routes at /api/order
        const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001';
        const url = `${API_BASE}/api/order`;

        const res = await axios.post(url, payload, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        console.log('Order response:', res.data);

        const newOrderId = res.data.orderId || ('ORD' + Math.floor(Math.random()*1000000).toString().padStart(6, '0'));
        setFinalTotal(cartTotal);
        setOrderId(newOrderId);
        setOrderSuccess(`Order placed successfully! Order ID: ${newOrderId}\nTotal: $${cartTotal.toFixed(2)}\nDelivery to: ${name}, ${address}, ${city} ${zip}\nEmail: ${email}\nMobile: ${mobile}`);
        setCart([]);
        setShowPayment(false);
        setName('');
        setMobile('');
        setEmail('');
        setAddress('');
        setCity('');
        setZip('');
      } catch (err) {
        console.error('Order API error:', err.response?.data || err.message);
        alert('Failed to place order. Please try again.');
      }
    })();
  };

  const closeSuccess = () => {
    setOrderSuccess('');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <>
      <motion.div 
        className="space-y-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div 
          variants={itemVariants}
          className="bg-gradient-to-r from-emerald-600/20 via-green-600/20 to-cyan-600/20 backdrop-blur-xl rounded-2xl border border-emerald-500/30 shadow-2xl p-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-emerald-400 via-green-400 to-cyan-400 bg-clip-text text-transparent">
                Pharmacy Store 💊
              </h1>
              <p className="text-white/60 mt-1">Nutrition supplements & healthcare essentials. Fast delivery.</p>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/20">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-transparent outline-none text-white placeholder-white/60 w-64"
                />
              </div>
              <div className="text-sm text-white/70">
                <p>🛒 Cart: {cart.length} items</p>
                <p className="font-semibold">${cartTotal.toFixed(2)}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* AI Recommendations */}
        <motion.section variants={itemVariants}>
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <span>🤖</span> AI Recommended Products
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {products.filter(p => p.aiRecommended).map((product, index) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAdd={addToCart}
                delay={index * 0.1}
              />
            ))}
          </div>
        </motion.section>

        {/* Category Tabs */}
        <motion.section variants={itemVariants}>
          <div className="flex flex-wrap gap-2 mb-6 -mx-2">
            {['all', 'nutrients', 'fitness', 'medicines'].map((category) => (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex-1 min-w-[100px] mx-2 ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-lg shadow-emerald-500/25'
                    : 'bg-white/10 text-white/70 border border-white/20 hover:bg-white/20'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category === 'all' ? 'All' : category.charAt(0).toUpperCase() + category.slice(1)}
              </motion.button>
            ))}
          </div>
        </motion.section>

        {/* Products Grid */}
        <motion.section variants={itemVariants}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map((product, index) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAdd={addToCart}
                delay={index * 0.05}
              />
            ))}
          </div>
        </motion.section>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <motion.section 
            variants={itemVariants}
            className="bg-gradient-to-br from-slate-800/70 to-slate-900/70 backdrop-blur-xl rounded-2xl border border-purple-500/30 p-6"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              🛒 Shopping Cart ({cart.length} items)
            </h2>
            <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{item.image}</span>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-white truncate">{item.name}</p>
                      <p className="text-white/60 text-sm">${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-10 h-10 bg-red-500/20 hover:bg-red-500/30 rounded-lg flex items-center justify-center text-white transition-colors"
                    >
                      -
                    </button>
                    <span className="text-white font-semibold w-8 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-10 h-10 bg-green-500/20 hover:bg-green-500/30 rounded-lg flex items-center justify-center text-white transition-colors"
                    >
                      +
                    </button>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="ml-2 p-1.5 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-red-300 hover:text-red-100 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="flex justify-between text-lg">
                <span className="text-white/80">Total:</span>
                <span className="font-bold text-white">${cartTotal.toFixed(2)}</span>
              </div>
              <motion.button
                onClick={checkout}
                className="w-full py-4 bg-gradient-to-r from-emerald-500 via-green-500 to-cyan-500 hover:from-emerald-600 hover:via-green-600 hover:to-cyan-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Proceed to Checkout 💳
              </motion.button>
            </div>
          </motion.section>
        )}

        {/* Checkout Modal */}
        {showCheckout && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4"
            onClick={() => setShowCheckout(false)}
          >
            <motion.div 
              initial={{ scale: 0.7, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-slate-900/95 via-slate-800/90 to-slate-900/95 backdrop-blur-2xl rounded-3xl border border-purple-400/30 p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  Delivery Details 📦
                </h2>
                <button 
                  onClick={() => setShowCheckout(false)}
                  className="p-2 hover:bg-white/10 rounded-xl transition-colors"
                >
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <form onSubmit={submitOrder} className="space-y-6">
                <div>
                  <label className="block text-white/90 font-semibold mb-3 text-lg">Personal Information</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Full Name *</label>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-4 bg-white/5 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/50 transition-all text-lg"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Mobile Number *</label>
                      <input
                        required
                        type="tel"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        className="w-full p-4 bg-white/5 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/50 transition-all text-lg"
                        placeholder="+1 234 567 8900"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-white/90 font-semibold mb-3 text-lg">Email Address *</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-4 bg-white/5 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/50 transition-all text-lg"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-white/90 font-semibold mb-3 text-lg">Delivery Address *</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <input
                        required
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full p-4 bg-white/5 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/50 transition-all text-lg"
                        placeholder="Street address, apartment, suite, etc."
                      />
                    </div>
                    <div>
                      <input
                        required
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full p-4 bg-white/5 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/50 transition-all text-lg"
                        placeholder="City"
                      />
                    </div>
                    <div>
                      <input
                        required
                        type="text"
                        value={zip}
                        onChange={(e) => setZip(e.target.value)}
                        className="w-full p-4 bg-white/5 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/50 transition-all text-lg"
                        placeholder="ZIP/Postal code"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-6 border-t border-white/20">
                  <motion.button
                    type="button"
                    onClick={() => setShowCheckout(false)}
                    className="flex-1 py-4 px-8 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl text-white font-semibold text-lg transition-all"
                    whileHover={{ scale: 1.02 }}
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    type="submit"
                    className="flex-1 py-4 px-8 bg-gradient-to-r from-emerald-500 via-green-500 to-cyan-500 hover:from-emerald-600 hover:via-green-600 hover:to-cyan-600 text-white font-bold text-lg rounded-2xl shadow-2xl shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Confirm Order & Pay ₹{cartTotal.toFixed(0)}
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}

        {/* Payment QR Modal */}
        {showPayment && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4"
            onClick={() => setShowPayment(false)}
          >
            <motion.div 
              initial={{ scale: 0.7, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-emerald-900/95 to-green-900/95 backdrop-blur-2xl rounded-3xl border-4 border-emerald-400/50 p-10 w-full max-w-2xl text-center shadow-2xl relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500/20 to-green-500/20 rounded-3xl blur-xl -z-10 animate-pulse"></div>
              
              <div className="relative z-10">
                <div className="text-7xl mb-8 animate-bounce">💳</div>
                <h2 className="text-4xl font-bold bg-gradient-to-r from-emerald-300 via-white to-green-300 bg-clip-text text-transparent mb-6">
                  Scan to Pay
                </h2>
                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-4 border-white/20 shadow-2xl mb-8 max-w-xs mx-auto">
                  <img 
                    src="/scanqr.jpeg" 
                    alt="Scan QR Code" 
                    className="w-64 h-64 object-contain mx-auto rounded-2xl shadow-2xl border-4 border-white/30"
                  />
                </div>
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/20 mb-8">
                  <p className="text-xl font-bold text-white mb-2">₹{cartTotal.toFixed(0)}</p>
                  <p className="text-emerald-300 text-lg">UPI Payment</p>
                </div>
                
                <motion.button
                  onClick={completePayment}
                  className="w-full py-5 px-8 bg-gradient-to-r from-emerald-500 via-green-500 to-cyan-500 hover:from-emerald-600 hover:via-green-600 hover:to-cyan-600 text-white font-bold text-xl rounded-2xl shadow-2xl shadow-emerald-500/40 hover:shadow-emerald-500/60 transition-all uppercase tracking-wide"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Payment Done ✅
                </motion.button>

                <motion.button
                  onClick={() => setShowPayment(false)}
                  className="w-full mt-4 py-4 px-8 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl text-white font-semibold text-lg transition-all"
                  whileHover={{ scale: 1.02 }}
                >
                  Change Payment Method
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Order Success Modal */}
        {orderSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4"
            onClick={closeSuccess}
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-emerald-500/20 via-green-500/20 to-cyan-500/20 backdrop-blur-2xl rounded-3xl border-4 border-emerald-400/40 p-12 w-full max-w-2xl text-center shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-8xl mb-8 animate-bounce">🎉</div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-emerald-300 via-white to-green-300 bg-clip-text text-transparent mb-6">
                Order Confirmed!
              </h2>
              <div className="bg-white/20 backdrop-blur-xl rounded-3xl p-8 border border-white/30 shadow-2xl mb-8">
                <div className="text-3xl font-mono font-bold text-white mb-4 tracking-wide bg-black/30 py-3 px-6 rounded-2xl">
                  {orderId}
                </div>
                <div className="grid grid-cols-2 gap-4 text-lg">
                  <div>
                    <p className="text-white/80">Amount Paid:</p>
                    <p className="font-bold text-emerald-300 text-2xl">₹{finalTotal.toFixed(0)}</p>
                  </div>
                  <div>
                    <p className="text-white/80">Delivery:</p>
                    <p className="text-green-300 font-semibold">2-3 Days</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3 mb-8 text-left text-white/90 max-w-md mx-auto">
                <p><span className="font-semibold text-emerald-300">📱 Mobile:</span> {mobile}</p>
                <p><span className="font-semibold text-emerald-300">✉️ Email:</span> {email}</p>
                <p><span className="font-semibold text-emerald-300">📍 Address:</span> {name}<br/>{address}, {city} - {zip}</p>
              </div>

              <motion.button
                onClick={closeSuccess}
                className="w-full py-5 px-8 bg-gradient-to-r from-emerald-500 via-green-500 to-cyan-500 hover:from-emerald-600 hover:via-green-600 hover:to-cyan-600 text-white font-bold text-xl rounded-2xl shadow-2xl shadow-emerald-500/40 hover:shadow-emerald-500/60 transition-all tracking-wide"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Track Order & Continue Shopping 🛒
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </>
  );
};

const ProductCard = ({ product, onAdd, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ scale: 1.05, y: -10 }}
      className="bg-gradient-to-br from-white/10 via-white/5 to-slate-800/30 backdrop-blur-xl rounded-2xl border border-white/20 p-6 group hover:border-emerald-400/50 shadow-xl hover:shadow-emerald-500/30 transition-all duration-300 overflow-hidden"
    >
      <div className="text-5xl mb-6 text-center group-hover:scale-110 transition-transform duration-300">{product.image}</div>
      <h3 className="font-bold text-white text-xl mb-3 leading-tight">{product.name}</h3>
      <p className="text-white/70 text-sm mb-6 line-clamp-2 leading-relaxed">{product.description}</p>
      <div className="flex items-center justify-between items-end mb-6">
        <span className="text-2xl font-black bg-gradient-to-r from-emerald-400 to-green-500 bg-clip-text text-transparent drop-shadow-lg">
          ${product.price.toFixed(2)}
        </span>
        {product.aiRecommended && (
          <span className="text-xs bg-emerald-500/30 text-emerald-200 px-3 py-1.5 rounded-full font-semibold border border-emerald-400/50 shadow-md">
            🤖 AI Pick
          </span>
        )}
      </div>
      <motion.button
        onClick={() => onAdd(product)}
        className="w-full py-4 px-6 bg-gradient-to-r from-emerald-500 via-green-500 to-cyan-500 hover:from-emerald-600 hover:via-green-600 hover:to-cyan-600 text-white font-bold rounded-2xl shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all group-hover:scale-[1.02] text-lg tracking-wide"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Add to Cart 🛒
      </motion.button>
    </motion.div>
  );
};

export default Pharmacy;
