import React from 'react';

const Header = ({ onLogout }) => {
  return (
    <header className="app-header">
      <div className="logo">LOGO</div>
      <button onClick={onLogout} className="logout-btn">Chiqish</button>
    </header>
  );
};

export default Header;