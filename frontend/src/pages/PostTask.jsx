import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PlusCircle, Star } from 'lucide-react';
import InsufficientStarsModal from '../components/InsufficientStarsModal';

const PostTask = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [openModal, setOpenModal] = useState(false);

  const [task, setTask] = useState({
    title: '',
    description: '',
    starReward: 0
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) return;

    if (user.starBalance < task.starReward) {
      setOpenModal(true);
      return;
    }

    try {
      await axios.post(
        'http://localhost:5000/api/tasks',
        task,
        {
          headers: {
            'x-auth-token': localStorage.getItem('token')
          }
        }
      );

      navigate('/tasks');
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">

      <InsufficientStarsModal
        open={openModal}
        onClose={() => setOpenModal(false)}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm"
      >
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <PlusCircle className="text-indigo-600" /> Create New Task
        </h2>

        <div className="space-y-4">

          <input
            type="text"
            placeholder="What needs to be done?"
            className="w-full p-4 bg-gray-50 rounded-2xl"
            onChange={(e) => setTask({ ...task, title: e.target.value })}
          />

          <textarea
            placeholder="Describe the task in detail..."
            className="w-full p-4 bg-gray-50 rounded-2xl h-32"
            onChange={(e) => setTask({ ...task, description: e.target.value })}
          />

          <div className="bg-orange-50 p-4 rounded-2xl flex items-center justify-between">
            <span className="text-orange-700 font-semibold flex items-center gap-2">
              <Star size={18} /> Set Reward (Stars)
            </span>

            <input
              type="number"
              className="w-24 p-2 bg-white rounded-xl text-center font-bold"
              value={task.starReward}
              onChange={(e) =>
                setTask({ ...task, starReward: Number(e.target.value) })
              }
            />
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-black"
          >
            Post Task & Lock Stars
          </button>

        </div>
      </motion.div>
    </div>
  );
};

export default PostTask;