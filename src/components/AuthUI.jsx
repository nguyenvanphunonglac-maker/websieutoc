import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUserCircle, FaSignOutAlt, FaCog } from 'react-icons/fa';
import './AuthUI.css';

const AuthUI = ({ user, onLogout }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  if (!user) {
    return (
      <button 
        className="btn btn-primary btn-sm"
        onClick={() => navigate('/admin/login')}
      >
        <FaUserCircle /> Đăng nhập
      </button>
    );
  }

  return (
    <div className="auth-ui">
      <div className="user-dropdown">
        <button 
          className="user-button"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <img 
            src={user.avatar || 'https://via.placeholder.com/32'} 
            alt={user.name || 'User'}
            className="user-avatar"
          />
          <span className="user-name">{user.name || user.email}</span>
        </button>

        {isDropdownOpen && (
          <div className="dropdown-menu">
            <button 
              className="dropdown-item"
              onClick={() => {
                navigate('/admin/dashboard');
                setIsDropdownOpen(false);
              }}
            >
              <FaUserCircle /> Dashboard
            </button>
            <button 
              className="dropdown-item"
              onClick={() => {
                navigate('/admin/dashboard');
                setIsDropdownOpen(false);
              }}
            >
              <FaCog /> Cài đặt
            </button>
            <hr />
            <button 
              className="dropdown-item"
              onClick={() => {
                onLogout?.();
                setIsDropdownOpen(false);
              }}
            >
              <FaSignOutAlt /> Đăng xuất
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthUI;
