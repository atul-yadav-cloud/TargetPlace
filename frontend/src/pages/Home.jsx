import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Send } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[90vh] px-4">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">Choose Your Path</h1>
        <p className="text-gray-500 max-w-md mx-auto text-lg">TargetPlace par aap task de sakte hain ya stars earn kar sakte hain.</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
        {/* Creator Option */}
        <motion.div 
          whileHover={{ scale: 1.03, y: -5 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/post-task')}
          className="cursor-pointer bg-white border-2 border-indigo-50 p-8 rounded-[2.5rem] shadow-xl shadow-indigo-50 flex flex-col items-center text-center group transition-all hover:border-indigo-500"
        >
          <div className="bg-indigo-100 p-6 rounded-3xl mb-6 group-hover:bg-indigo-600 transition-colors">
            <Send className="text-indigo-600 group-hover:text-white" size={40} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">I want to Give Tasks</h2>
          <p className="text-gray-500 mt-2">Post tasks, set your own price, and get work done quickly.</p>
        </motion.div>

        {/* Doer Option */}
        <motion.div 
          whileHover={{ scale: 1.03, y: -5 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/tasks')}
          className="cursor-pointer bg-white border-2 border-green-50 p-8 rounded-[2.5rem] shadow-xl shadow-green-50 flex flex-col items-center text-center group transition-all hover:border-green-500"
        >
          <div className="bg-green-100 p-6 rounded-3xl mb-6 group-hover:bg-green-600 transition-colors">
            <Briefcase className="text-green-600 group-hover:text-white" size={40} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">I want to Do Tasks</h2>
          <p className="text-gray-500 mt-2">Browse tasks like a marketplace and earn stars for your skills.</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;