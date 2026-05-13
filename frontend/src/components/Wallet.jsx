import React from 'react';
import { motion } from 'framer-motion';
import { Star, ArrowUpRight, TrendingUp } from 'lucide-react';
import api from '../utils/api';

const Wallet = ({ user }) => {

  const handleBuyStars = async () => {
    // Razorpay Integration Logic
    const amountInRupees = 100;
    try {
      const { data: order } = await api.post('/wallet/create-order', { amount: amountInRupees });
      
      const options = {
        key: "YOUR_RAZORPAY_KEY", // Replace with real key
        amount: order.amount,
        currency: "INR",
        name: "TargetPlace",
        description: "Buying 90 Stars",
        order_id: order.id,
        handler: async (response) => {
          const res = await api.post('/wallet/verify', {
            ...response,
            amountInRupees
          });
          alert(`Success! New Balance: ${res.data.starBalance} Stars`);
          window.location.reload();
        }
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) { console.error(err); }
  };

  return (
    <motion.div 
      initial={{ scale: 0.95 }}
      animate={{ scale: 1 }}
      className="bg-black text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden"
    >
      <TrendingUp className="absolute -right-4 -top-4 text-white/10" size={120} />
      
      <div className="relative z-10">
        <p className="text-gray-400 text-xs font-black uppercase tracking-widest mb-1">Available Stars</p>
        <div className="flex items-center gap-2 text-4xl font-black mb-8 italic">
          <Star size={32} className="text-yellow-400" fill="currentColor" /> {user?.starBalance || 0}
        </div>

        <div className="space-y-4">
          <div className="flex justify-between text-sm border-b border-white/10 pb-2">
            <span className="text-gray-400">Locked Stars</span>
            <span className="font-bold">⭐ {user?.lockedStars || 0}</span>
          </div>

          <button 
            onClick={handleBuyStars}
            className="w-full bg-white text-black py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-indigo-400 transition-all group"
          >
            Add Stars <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
          <p className="text-[10px] text-center text-gray-500 font-bold">100 RUPEES = 90 STARS</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Wallet;