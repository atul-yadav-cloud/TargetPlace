import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock } from 'lucide-react';

const Signup = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'doer'
  });

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.msg || "Signup Failed");
        return;
      }

      alert("Account Created Successfully");

      window.location.href = "/login";

    } catch (error) {

      console.log(error);

      alert("Something went wrong");

    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md border border-gray-100"
      >

        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-indigo-600 italic">
            Create Account
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div className="relative">
            <User className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Name"
              className="w-full pl-10 pr-4 py-3 border rounded-xl"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value
                })
              }
            />
          </div>

          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" />
            <input
              type="email"
              placeholder="Email"
              className="w-full pl-10 pr-4 py-3 border rounded-xl"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value
                })
              }
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400" />
            <input
              type="password"
              placeholder="Password"
              className="w-full pl-10 pr-4 py-3 border rounded-xl"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  password: e.target.value
                })
              }
            />
          </div>

          <select
            className="w-full border rounded-xl px-4 py-3"
            onChange={(e) =>
              setFormData({
                ...formData,
                role: e.target.value
              })
            }
          >
            <option value="doer">Doer</option>
            <option value="creator">Creator</option>
          </select>

          <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold">
            Create Account
          </button>

        </form>
      </motion.div>
    </div>
  );
};

export default Signup;