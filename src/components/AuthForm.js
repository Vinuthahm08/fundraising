import React, { useState } from 'react';
import { FaEnvelope, FaLock, FaUser, FaSpinner } from 'react-icons/fa';
import sampleImg from '../assets/dog.jpg';
import { useNavigate } from 'react-router-dom';
import { auth, db } from './firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

const Auth = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isSignup) {
        // Sign Up
        if (!formData.name) {
          setError('Name is required');
          setLoading(false);
          return;
        }

        const userCredential = await createUserWithEmailAndPassword(
          auth, 
          formData.email, 
          formData.password
        );
        
        await setDoc(doc(db, "users", userCredential.user.uid), {
          name: formData.name,
          email: formData.email,
          createdAt: serverTimestamp()
        });
      } else {
        // Login
        await signInWithEmailAndPassword(
          auth, 
          formData.email, 
          formData.password
        );
      }
      
      navigate('/dashboard');
    } catch (err) {
      console.error("Auth error:", err);
      let errorMessage = err.message;
      
      // Friendly error messages
      if (err.code.includes('email-already-in-use')) {
        errorMessage = 'Email already in use';
      } else if (err.code.includes('invalid-email')) {
        errorMessage = 'Invalid email address';
      } else if (err.code.includes('weak-password')) {
        errorMessage = 'Password should be at least 6 characters';
      } else if (err.code.includes('user-not-found') || err.code.includes('wrong-password')) {
        errorMessage = 'Invalid email or password';
      } else {
        errorMessage = errorMessage.replace('Firebase: ', '').replace(/\(auth\/.*?\)/, '');
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-full h-full clip-diagonal">
          <img src={sampleImg} alt="Background" className="w-full h-full object-cover" />
        </div>
      </div>

      <div className="relative z-10 w-full h-full flex items-center justify-start pl-12">
        <div className="w-full max-w-md">
          <div className="flex space-x-4 mb-6">
            <button
              onClick={() => setIsSignup(false)}
              className={`px-6 py-2 rounded-full font-semibold ${!isSignup ? 'bg-black text-white' : 'text-black'}`}
            >
              Login
            </button>
            <button
              onClick={() => setIsSignup(true)}
              className={`px-6 py-2 rounded-full font-semibold ${isSignup ? 'bg-black text-white' : 'text-black'}`}
            >
              Sign Up
            </button>
          </div>

          <h2 className="text-2xl font-bold mb-6 text-black">{isSignup ? 'Sign Up' : 'Login'}</h2>

          {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

          <form onSubmit={handleAuth}>
            {isSignup && (
              <>
                <label className="block text-black mb-1">Full Name</label>
                <div className="flex items-center bg-gray-100 rounded-full px-4 mb-4">
                  <FaUser className="text-gray-500 mr-2" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    className="bg-transparent outline-none py-2 w-full"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
              </>
            )}

            <label className="block text-black mb-1">Email</label>
            <div className="flex items-center bg-gray-100 rounded-full px-4 mb-4">
              <FaEnvelope className="text-gray-500 mr-2" />
              <input
                type="email"
                name="email"
                placeholder="abc@gmail.com"
                className="bg-transparent outline-none py-2 w-full"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <label className="block text-black mb-1">Password</label>
            <div className="flex items-center bg-gray-100 rounded-full px-4 mb-6">
              <FaLock className="text-gray-500 mr-2" />
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                className="bg-transparent outline-none py-2 w-full"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white font-semibold py-2 rounded-full transition hover:bg-opacity-90 flex items-center justify-center"
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin mr-2" />
                  {isSignup ? 'Signing Up...' : 'Logging In...'}
                </>
              ) : (
                isSignup ? 'Sign Up' : 'Login'
              )}
            </button>
          </form>
        </div>
      </div>

      <style jsx>{`
        .clip-diagonal {
          clip-path: polygon(30% 0, 100% 0, 100% 100%, 0% 100%);
          width: 70%;
          height: 100%;
        }
      `}</style>
    </div>
  );
};

export default Auth;