
import React from 'react';
import logo from '../../assets/BidSphere.png'
const AuthLayout = ({ children }) => {
  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="logo-wrapper">
          <img src={logo} alt="Logo" className="auth-logo" />
        </div>
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
