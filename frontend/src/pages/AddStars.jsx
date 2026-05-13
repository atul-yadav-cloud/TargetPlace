import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddStars = () => {
  const [amount, setAmount] = useState(0);
  const navigate = useNavigate();

  const handlePayment = async () => {
    try {
      // TODO: Razorpay integration yaha aayega
      alert("Payment Gateway Open (Demo)");

      // example: backend call after payment success
      await axios.post("http://localhost:5000/api/payment/add-stars", {
        stars: amount
      });

      alert("Stars Added Successfully");

      navigate(-1); // 👈 back page redirect
    } catch (err) {
      console.log(err);
      alert("Payment failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-md w-96">
        <h2 className="text-xl font-bold mb-4">Add Stars</h2>

        <input
          type="number"
          placeholder="Enter stars"
          className="w-full border p-2 rounded mb-4"
          onChange={(e) => setAmount(e.target.value)}
        />

        <button
          onClick={handlePayment}
          className="w-full bg-indigo-600 text-white py-2 rounded"
        >
          Pay & Add Stars
        </button>
      </div>
    </div>
  );
};

export default AddStars;