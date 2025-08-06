import React, { useState } from 'react';
import { toast } from 'react-toastify'; 

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
  
    if (!username.trim() && !password.trim()) {
      toast.error("Username va parolni kiriting!"); 
      return;
    }
    
    if (!username.trim()) {
      toast.error("Username kiriting!"); 
      return;
    }
    
    if (!password.trim()) {
      toast.error("Parol kiriting!"); 
      return;
    }
    
  
    onLogin(username, password);
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">
      <h2>Tizimga kirish</h2>
      
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      
      />
      
      <input
        type="password"
        placeholder="Parol"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
    
      />
      
      <button type="submit">Kirish</button>
      
      <div className="login-hint">
        <small>Test uchun har qanday username va parol kifoya</small>
      </div>
    </form>
  );
};

export default Login;