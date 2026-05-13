import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Star, Clock, ChevronRight } from 'lucide-react';

const TaskMarketplace = () => {
  const navigate = useNavigate();
  
  // Dummy Data for Preview
  const tasks = [
    { id: 1, title: "Logo Design for Startup", price: 450, duration: "2 Days", status: "open" },
    { id: 2, title: "React Website Bug Fix", price: 120, duration: "5 Hours", status: "occupied" },
    { id: 3, title: "Content Writing (500 words)", price: 90, duration: "1 Day", status: "open" },
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-black text-gray-900">Available Tasks</h2>
        <div className="bg-white px-4 py-2 rounded-xl shadow-sm text-sm font-bold border border-gray-100">
          Total: {tasks.length} Tasks
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.map((task) => (
          <motion.div 
            key={task.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -8 }}
            className={`bg-white rounded-[2rem] p-6 shadow-md border ${task.status === 'occupied' ? 'opacity-60 grayscale' : 'border-gray-50'}`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full text-xs font-black flex items-center gap-1 uppercase tracking-tighter">
                <Star size={14} fill="currentColor" /> {task.price} Stars
              </div>
              {task.status === 'occupied' && (
                <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase">Occupied</span>
              )}
            </div>

            <h3 className="text-xl font-bold text-gray-900 leading-tight mb-2">{task.title}</h3>
            
            <div className="flex items-center gap-4 text-gray-500 text-sm mb-6">
              <span className="flex items-center gap-1 font-medium"><Clock size={16} /> {task.duration}</span>
            </div>

            <button 
              disabled={task.status === 'occupied'}
              onClick={() => navigate(`/task/${task.id}`)}
              className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 ${
                task.status === 'occupied' 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                : 'bg-indigo-600 text-white hover:bg-black shadow-lg shadow-indigo-100'
              }`}
            >
              {task.status === 'occupied' ? 'Already Taken' : 'View Details'} 
              <ChevronRight size={18} />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TaskMarketplace;