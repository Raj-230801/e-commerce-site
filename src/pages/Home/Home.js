import React, { useState, useEffect } from 'react';
import ProductCard from '../../components/ProductCard/ProductCard';
import { fetchProducts } from '../../api/api'; // Mock API call
import styles from './Home.module.css';
import { Link } from 'react-router-dom';

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data); // Get all products for now, filter for featured
      } catch (err) {
        setError("Failed to fetch products.");
      } finally {
        setLoading(false);
      }
    };
    getProducts();
  }, []);

  const featuredProducts = products.slice(0, 4); // Show only 4 featured products

  const categories = [
    { name: 'Electronics', imageUrl: '/images/Electronics.png' },
    { name: 'Musical Instruments', imageUrl: '/images/Musical Instruments.png' },
    { name: 'Bags & Accessories', imageUrl: '/images/Vintage Leather Backpack.png' },
    { name: 'Home Decor', imageUrl: '/images/Home Decor.png' },
  ];

  if (loading) return <div className={styles.loading}>Loading products...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <h1>Discover Your Next Favorite Thing</h1>
        <p>Explore our curated collection of unique and high-quality products.</p>
        <Link to="/shop" className={styles.shopNowButton}>Shop Now</Link>
      </section>

      <section className={styles.featuredProducts}>
        <h2>Featured Products</h2>
        <div className={styles.productList}>
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className={styles.categories}>
        <h2>Shop by Category</h2>
        <div className={styles.categoryGrid}>
          {categories.map((category, index) => (
            <Link to={`/shop?category=${category.name}`} key={index} className={styles.categoryCard}>
              <img src={category.imageUrl} alt={category.name} />
              <h3>{category.name}</h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;