import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { fetchProductById } from '../../api/api';
import styles from './ProductDetail.module.css';

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1); // State for quantity
  const { addToCart } = useCart();

  useEffect(() => {
    const getProduct = async () => {
      try {
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        setError("Failed to fetch product details.");
      } finally {
        setLoading(false);
      }
    };
    getProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, quantity); // Pass quantity to addToCart
  };

  if (loading) return <div className={styles.loading}>Loading product details...</div>;
  if (error) return <div className={styles.error}>{error}</div>;
  if (!product) return <div className={styles.notFound}>Product not found.</div>;

  return (
    <div className={styles.productDetail}>
      <div className={styles.imageContainer}>
        <img src={product.imageUrl} alt={product.name} className={styles.productImage} />
      </div>
      <div className={styles.infoContainer}>
        <h1 className={styles.productName}>{product.name}</h1>
        <p className={styles.productPrice}>${product.price.toFixed(2)}</p>
        <div className={styles.productRating}>
          {'⭐'.repeat(Math.floor(product.rating))} ({product.rating} / 5)
        </div>
        <p className={styles.productDescription}>{product.description}</p>
        <p className={styles.stockInfo}>In Stock: {product.stock}</p> {/* Display stock */}

        <div className={styles.quantitySelector}>
          <label htmlFor="quantity">Quantity:</label>
          <input
            type="number"
            id="quantity"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(parseInt(e.target.value) || 1)} // Parse to int, default to 1
            className={styles.quantityInput}
          />
        </div>

        <div className={styles.actions}>
          <button className={styles.addToCartButton} onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
        {/* Add more details like specifications, reviews section */}
      </div>
    </div>
  );
}

export default ProductDetail;