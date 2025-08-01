import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import styles from './ProductCard.module.css';

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className={styles.productCard}>
      <Link to={`/products/${product.id}`} className={styles.productLink}>
        <img src={product.imageUrl} alt={product.name} className={styles.productImage} />
        <h3 className={styles.productName}>{product.name}</h3>
      </Link>
      <p className={styles.productPrice}>${product.price.toFixed(2)}</p>
      {product.rating && ( // Display rating if available
        <div className={styles.productRating}>
          {'⭐'.repeat(Math.floor(product.rating))} ({product.rating})
        </div>
      )}
      <button className={styles.addToCartButton} onClick={handleAddToCart}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;