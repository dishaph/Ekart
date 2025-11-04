import React, { useContext } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import './Header.scss'
import { CartContext } from '../../Context/CartContext';
import Badge from '@mui/material/Badge';
import IconButton from '@mui/material/IconButton';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

function Header() {
  const { cartCount } = useContext(CartContext);
  const navigate = useNavigate()
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'

  const handleLogin = () => {
    localStorage.setItem('isLoggedIn', 'true')
    navigate('/')
  }

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn')
    navigate('/')
  }
  console.log('Header rendered');

  return (
    <header className="header">
      <div className="logo" onClick={() => navigate('/')}>Ekart</div>
      <nav>
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/add-product">Add Product</NavLink>
        <NavLink to="/cart" className="cart-link">
          <IconButton aria-label="cart">
            <Badge badgeContent={cartCount} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
        </NavLink>
      </nav>
      <div className="auth-section">
        {isLoggedIn ? (
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        ) : (
          <button className="login-btn" onClick={handleLogin}>Login</button>
        )}
      </div>
    </header>
  )
}

export default Header