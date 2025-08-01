import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import styles from './Header.module.css';

function Header() {
  const { cartItems } = useCart();
  const { user, logout } = useAuth();
  const totalItemsInCart = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>MyStore</Link>
        <nav className={styles.nav}>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link> {/* Link to the new Shop page */}
          {user ? (
            <>
              <span>Hello, {user.name || user.email.split('@')[0]}</span> {/* Display user name or part of email */}
              <button onClick={logout} className={styles.logoutButton}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link> {/* Link to Register page */}
            </>
          )}
          <Link to="/cart" className={styles.cartIcon}>
            🛒 ({totalItemsInCart})
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;