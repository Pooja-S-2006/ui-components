import React from 'react';
import './Navbar.css';

const Navbar = ({ cartCount, onCartClick, onHomeClick, onLoginClick, onLogoutClick, isAuthenticated }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand" onClick={onHomeClick}>
          <h1>ShopHub</h1>
        </div>
        
        <div className="navbar-menu">
          <button onClick={onHomeClick} className="nav-link">Home</button>
          <button onClick={onCartClick} className="nav-link cart-button">
            Cart {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
          {isAuthenticated ? (
            <button onClick={onLogoutClick} className="nav-link logout-button">Logout</button>
          ) : (
            <button onClick={onLoginClick} className="nav-link login-button">Login</button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
