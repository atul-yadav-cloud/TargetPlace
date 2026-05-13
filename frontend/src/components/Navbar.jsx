import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, Star, UserCircle } from 'lucide-react';

const Navbar = () => {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-black text-indigo-600 tracking-tighter italic">
          TargetPlace
        </Link>

        <div className="flex items-center gap-6">
          {user ? (
            <>
              <div className="hidden md:flex items-center gap-2 bg-yellow-50 text-yellow-700 px-4 py-2 rounded-full font-bold border border-yellow-100 text-sm">
                <Star size={16} fill="currentColor" /> {user.starBalance} Stars
              </div>
              <button onClick={handleLogout} className="text-gray-500 hover:text-red-500 transition-colors">
                <LogOut size={20} />
              </button>
            </>
          ) : (
            <div className="flex gap-3">
              <Link
                to="/login"
                className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="border border-indigo-600 text-indigo-600 px-6 py-2 rounded-xl font-bold"
              >
                Signup
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;