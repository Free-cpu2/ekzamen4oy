import React from 'react';

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="modern-spinner">
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
      </div>
      <p className="loader-text">Yuklanmoqda...</p>
    </div>
  );
};

export default Loader;