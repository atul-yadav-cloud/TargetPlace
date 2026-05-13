import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const InsufficientStarsModal = ({ open, onClose }) => {
  const navigate = useNavigate();

  if (!open) return null;

  const handleAddStars = () => {
    onClose();
    navigate('/add-stars');
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-6 rounded-2xl w-full max-w-sm relative"
      >
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-3 right-3">
          <X />
        </button>

        <h2 className="text-xl font-bold text-red-600">
          Insufficient Stars
        </h2>

        <p className="text-gray-600 mt-2">
          You don’t have enough stars to perform this action.
        </p>

        <button
          onClick={handleAddStars}
          className="w-full mt-5 bg-indigo-600 text-white py-2 rounded-xl"
        >
          Add Stars
        </button>
      </motion.div>
    </div>
  );
};

export default InsufficientStarsModal;