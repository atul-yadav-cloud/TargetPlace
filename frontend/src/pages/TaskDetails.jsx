import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { Star, Clock, CheckCircle, ArrowLeft } from 'lucide-react';

const TaskDetails = () => {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/tasks/all`).then(res => {
      const found = res.data.find(t => t._id === id);
      setTask(found);
    });
  }, [id]);

  const handleAccept = async () => {
    try {
      await api.put(`/tasks/accept/${id}`);
      alert("Task Accepted! Get to work.");
      navigate('/tasks');
    } catch (err) {
      alert(err.response.data.msg);
    }
  };

  if (!task) return <div className="p-20 text-center font-bold">Loading Details...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-12">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 mb-8 hover:text-black transition-colors font-bold text-sm">
        <ArrowLeft size={16} /> GO BACK
      </button>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-[3rem] p-8 md:p-12 border border-gray-100 shadow-2xl">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-10">
          <h1 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tighter">{task.title}</h1>
          <div className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-black flex items-center gap-2 text-xl">
            <Star size={24} fill="white" /> {task.starReward}
          </div>
        </div>

        <div className="flex gap-6 mb-10 overflow-x-auto pb-2">
          <div className="bg-gray-50 px-6 py-4 rounded-2xl flex flex-col min-w-[140px]">
            <span className="text-[10px] text-gray-400 font-black uppercase">Time Limit</span>
            <span className="text-gray-900 font-bold flex items-center gap-2 mt-1"><Clock size={16}/> {task.duration}</span>
          </div>
          <div className="bg-gray-50 px-6 py-4 rounded-2xl flex flex-col min-w-[140px]">
            <span className="text-[10px] text-gray-400 font-black uppercase">Client</span>
            <span className="text-gray-900 font-bold mt-1">{task.creator.name}</span>
          </div>
        </div>

        <div className="prose prose-indigo max-w-none mb-12">
          <h4 className="text-gray-400 font-black uppercase text-xs mb-4 tracking-widest">Requirements</h4>
          <p className="text-gray-600 leading-relaxed text-lg whitespace-pre-wrap">{task.description}</p>
        </div>

        {user?.role === 'doer' && task.status === 'open' && (
          <button 
            onClick={handleAccept}
            className="w-full bg-indigo-600 text-white py-5 rounded-[2rem] font-black text-xl shadow-2xl shadow-indigo-200 hover:bg-black transition-all flex items-center justify-center gap-3"
          >
            <CheckCircle /> Accept Task
          </button>
        )}
      </motion.div>
    </div>
  );
};

export default TaskDetails;