import React, { useEffect, useState } from 'react';
import { FaEdit, FaTrash, FaStar, FaRegStar } from 'react-icons/fa';
import "../../assets/css/SellerDashboard.css";
import API from '../../api/axios';
import { Link } from 'react-router-dom';
const SellerDashboard = () => {
  const supplierId = localStorage.getItem("supplierId")
  const token = localStorage.getItem("token")
  console.log("supplierId from sellerDashboard " + supplierId)
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      if (!supplierId) {
        setLoading(false);
        return;
      }

      try {
        const response = await API.get(`/products/supplierId/${supplierId}`);
        if (Array.isArray(response.data)) {
          setProducts(response.data);
        } else {
          setProducts([]);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [supplierId, token]);

  const StarRating = ({ rating }) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating - fullStars >= 0.5;

    return (
      <div className="star-rating">
        {[...Array(fullStars)].map((_, i) => <FaStar key={i} color="#FFD700" />)}
        {halfStar && <FaStar style={{ color: '#FFD700', opacity: 0.5 }} />}
        {[...Array(5 - fullStars - (halfStar ? 1 : 0))].map((_, i) => <FaRegStar key={i} color="#FFD700" />)}
        <span className="rating-number">{rating?.toFixed(1) || '0.0'}</span>
      </div>
    );
  };
  const ProductCard = ({ product }) => (
    <div className="product-card">
      <img src={product.image || '/placeholder.png'} alt={product.name} className="product-image" />
      <h4 className="product-name">{product.name}</h4>
      <StarRating rating={product.rating || 0} />
      <p className="product-stats">
        Sold: <strong>{product.sold || 0}</strong> | Available: <strong>{product.available || 0}</strong>
      </p>
      <p className="product-price" style={{ color: product.originalPrice ? 'red' : 'green' }}>
        {product.price || 'N/A'}
      </p>
      {product.originalPrice && (
        <p className="product-original-price">{product.originalPrice}</p>
      )}
      <div className="product-actions">
        <FaEdit className="action-icon edit-icon" title="Edit" />
        <FaTrash className="action-icon delete-icon" title="Delete" />
      </div>
    </div>
  );

  return (
    <div className="seller-dashboard-container">
      <div className="sidebar">
        <div className="seller-profile">
          <div className="profile-image-placeholder"></div>
          <p className="shop-name">Seller Shop</p>
        </div>
        <nav className="seller-nav">
          <a href="#" className="nav-item active">Products</a>
          <a href="#" className="nav-item">Edit Shop</a>
          <a href="#" className="nav-item">Messages</a>
          <a href="#" className="nav-item">Order History</a>
          <a href="#" className="nav-item bottom-link">Seller's Account</a>
        </nav>
      </div>

      <div className="main-content">
        <header className="content-header">
          <h2>My Products</h2>
          <Link className="btn login-btn " to={`/seller/addProductForm`}>Add New Product</Link>
        </header>

        <div className="products-grid">
          {loading ? (
            <p>Loading products...</p>
          ) : products.length === 0 ? (
            <p>No products available. Add your first product!</p>
          ) : (
            products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
