import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Signup from './pages/Signup';
import Login from './pages/Login';
import PostTask from './pages/PostTask';
import TaskMarketplace from './pages/TaskMarketplace';
import TaskDetails from './pages/TaskDetails';
import Navbar from './components/Navbar';
import AddStars from './pages/AddStars';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/post-task" element={<PostTask />} />
        <Route path="/tasks" element={<TaskMarketplace />} />
        <Route path="/task/:id" element={<TaskDetails />} />
        <Route path="/add-stars" element={<AddStars />} />
      </Routes>
    </div>
  );
}

export default App;