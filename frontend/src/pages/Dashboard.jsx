import React, { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, CheckCircle2, Clock, Star } from 'lucide-react';
import Wallet from '../components/Wallet';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [myTasks, setMyTasks] = useState([]);

  useEffect(() => {
    // Backend se sirf user se jude tasks mangwana
    api.get('/tasks/all').then(res => {
      const filtered = user.role === 'creator' 
        ? res.data.filter(t => t.creator._id === user.id)
        : res.data.filter(t => t.doer === user.id);
      setMyTasks(filtered);
    });
  }, [user]);

  const handleRelease = async (id) => {
    try {
      await api.put(`/tasks/release/${id}`);
      alert("Stars released to the Doer!");
      window.location.reload();
    } catch (err) { alert("Error releasing stars"); }
  };

  return (
    <div className="p-6 md:p-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
      
      {/* Left Side: Stats & Wallet */}
      <div className="space-y-8">
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <h2 className="text-xl font-black mb-6 flex items-center gap-2">
            <LayoutDashboard size={20} className="text-indigo-600" /> Stats
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl">
              <span className="text-sm font-bold text-gray-500">Active Tasks</span>
              <span className="text-xl font-black">{myTasks.filter(t => t.status === 'occupied').length}</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl">
              <span className="text-sm font-bold text-gray-500">Completed</span>
              <span className="text-xl font-black text-green-600">{myTasks.filter(t => t.status === 'released').length}</span>
            </div>
          </div>
        </div>
        
        {/* Wallet Component */}
        <Wallet user={user} />
      </div>

      {/* Right Side: Task Management */}
      <div className="lg:col-span-2">
        <h2 className="text-2xl font-black mb-8 italic text-gray-900">Your Activity</h2>
        <div className="space-y-4">
          {myTasks.length > 0 ? myTasks.map(task => (
            <motion.div 
              key={task._id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-6 rounded-3xl border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4"
            >
              <div>
                <h4 className="font-bold text-lg text-gray-900">{task.title}</h4>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs font-black text-indigo-600 uppercase tracking-tighter">⭐ {task.starReward} Stars</span>
                  <span className={`text-[10px] px-2 py-1 rounded-md font-bold uppercase ${
                    task.status === 'occupied' ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'
                  }`}>
                    {task.status}
                  </span>
                </div>
              </div>

              {user.role === 'creator' && task.status === 'occupied' && (
                <button 
                  onClick={() => handleRelease(task._id)}
                  className="bg-green-600 text-white px-6 py-2 rounded-xl font-bold text-sm shadow-lg shadow-green-100 hover:bg-black transition-all"
                >
                  Release Stars
                </button>
              )}
            </motion.div>
          )) : (
            <div className="text-center py-20 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
              <p className="text-gray-400 font-bold">No tasks found in your history.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;