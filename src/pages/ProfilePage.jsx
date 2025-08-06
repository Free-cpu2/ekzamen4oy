import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import CardList from '../components/CardList';
import Loader from '../components/Loader'; 

const ProfilePage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true); 

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    navigate('/login');
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500); 

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div>
      <Header onLogout={handleLogout} />
      <main>
        <CardList />
      </main>
    </div>
  );
};

export default ProfilePage;