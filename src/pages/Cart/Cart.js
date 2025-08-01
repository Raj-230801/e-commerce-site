import React from 'react';
import { useCart } from '../../contexts/CartContext';
import { Link } from 'react-router-dom';
import styles from './Cart.module.css';

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useCart();

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  if (cartItems.length === 0) {
    return (
      <div className={styles.emptyCart}>
        <h2>Your Cart is Empty</h2>
        <p>Looks like you haven't added anything to your cart yet.</p>
        <Link to="/" className={styles.shopNowButton}>Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className={styles.cart}>
      <h2>Your Shopping Cart</h2>
      <div className={styles.cartItems}>
        {cartItems.map(item => (
          <div key={item.id} className={styles.cartItem}>
            <img src={item.imageUrl} alt={item.name} className={styles.itemImage} />
            <div className={styles.itemDetails}>
              <h3>{item.name}</h3>
              <p>${item.price.toFixed(2)}</p>
              <div className={styles.quantityControl}>
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              </div>
              <button onClick={() => removeFromCart(item.id)} className={styles.removeButton}>Remove</button>
            </div>
          </div>
        ))}
      </div>
      <div className={styles.cartSummary}>
        <h3>Total: ${calculateTotal()}</h3>
        <button onClick={clearCart} className={styles.clearCartButton}>Clear Cart</button>
        <Link to="/checkout" className={styles.checkoutButton}>Proceed to Checkout</Link>
      </div>
    </div>
  );
}

export default Cart;