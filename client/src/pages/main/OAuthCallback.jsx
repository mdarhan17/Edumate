import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { decodeJwt } from 'jose';

export default function OAuthCallback() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const token = query.get('token');

    if (!token) {
      navigate('/login');
      return;
    }

    try {
      const decoded = decodeJwt(token);
      const role = (decoded.role || '').toLowerCase();

      // Save token and user info to localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(decoded));
      localStorage.setItem('role', role);
      localStorage.setItem('userName', decoded.name || '');
      localStorage.setItem('userEmail', decoded.email || '');

      // Redirect based on role
      if (role === 'student') {
        navigate('/student-dashboard');
      } else if (role === 'instructor') {
        navigate('/instructor-dashboard');
      } else {
        navigate('/');
      }
    } catch (error) {
      console.error('Invalid token:', error);
      navigate('/login');
    }
  }, [location, navigate]);

  return <div>Loading...</div>;
}
