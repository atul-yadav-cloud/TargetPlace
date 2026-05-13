import React from 'react';
import { motion } from 'framer-motion';
import { Star, Clock, ChevronRight, Lock } from 'lucide-react';

const TaskCard = ({ task, onClick }) => {
  const isOccupied = task.status === 'occupied';

  return (
    <motion.div 
      whileHover={!isOccupied ? { y: -8, shadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" } : {}}
      className={`relative bg-white rounded-[2.5rem] p-6 border transition-all ${
        isOccupied ? 'border-gray-100 opacity-60' : 'border-gray-50 shadow-sm hover:border-indigo-100'
      }`}
    >
      <div className="flex justify-between items-start mb-6">
        <div className="bg-orange-50 text-orange-700 px-4 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 uppercase tracking-wider">
          <Star size={14} fill="currentColor" /> {task.starReward} Stars
        </div>
        {isOccupied && (
          <div className="flex items-center gap-1 text-red-500 font-bold text-[10px] uppercase bg-red-50 px-2 py-1 rounded-md">
            <Lock size={12} /> Occupied
          </div>
        )}
      </div>

      <h3 className="text-xl font-bold text-gray-900 leading-snug mb-3">{task.title}</h3>
      <p className="text-gray-500 text-sm line-clamp-2 mb-6">{task.description}</p>

      <div className="flex items-center gap-4 text-gray-400 text-xs font-bold mb-6 border-t border-gray-50 pt-4 uppercase tracking-widest">
        <span className="flex items-center gap-1.5"><Clock size={14} /> {task.duration}</span>
      </div>

      <button 
        disabled={isOccupied}
        onClick={() => onClick(task._id)}
        className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 ${
          isOccupied 
          ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
          : 'bg-indigo-600 text-white hover:bg-black shadow-xl shadow-indigo-50'
        }`}
      >
        {isOccupied ? 'Already Taken' : 'View Details'} 
        {!isOccupied && <ChevronRight size={18} />}
      </button>
    </motion.div>
  );
};

export default TaskCard;