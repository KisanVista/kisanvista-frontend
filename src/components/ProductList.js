import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { t } from '../i18n';
import './ProductList.css';

import image1 from '../assets/eCommerce/slider/image1.png';
import image2 from '../assets/eCommerce/slider/image2.png';
import image3 from '../assets/eCommerce/slider/image3.png';
import image4 from '../assets/eCommerce/slider/image4.png';

import productImages from '../assets/eCommerce/products/productImages';

const ProductList = ({ category }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:5000/api/product?category=${category}`);

        const productsWithImages = response.data.products.map((product) => {
          const imageName = product.product_image.split('.')[0];
          return {
            ...product,
            product_image: productImages[imageName]
          };
        });

        setProducts(productsWithImages);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, [category]);

  const carouselItems = [
    { image: image1, title: "Special Offer 1" },
    { image: image2, title: "Top Rated Product" },
    { image: image3, title: "New Arrival" },
    { image: image4, title: "Seasonal Sale" }
  ];

  if (loading) {
    return <div className="loading-message">{t('Loading products...')}</div>;
  }

  if (products.length === 0) {
    return <div className="no-products-message">{t('No products found for this category.')}</div>;
  }

  const handleCardClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  const handleAddToCartClick = (event, productId) => {
    event.stopPropagation(); // Prevents the card click from firing
    console.log(`Add to cart clicked for product ID: ${productId}`);
    // You will add the actual "add to cart" logic here later
  };

  return (
    <div className="product-list-container">
      {/* Product Slider/Carousel */}
      <div className="carousel-wrapper">
        <div className="carousel-container infinite-scroll">
          {carouselItems.map((item, index) => (
            <div key={index} className="carousel-item">
              <img src={item.image} alt={item.title} className="carousel-image" />
            </div>
          ))}
          {carouselItems.map((item, index) => (
            <div key={index + carouselItems.length} className="carousel-item">
              <img src={item.image} alt={item.title} className="carousel-image" />
            </div>
          ))}
        </div>
      </div>

      {/* Product Grid (Product Listing) */}
      <div className="product-grid">
        {products.map((product) => (
          <div
            key={product._id}
            className="product-card"
            onClick={() => handleCardClick(product._id)} // Click handler for navigation
          >
            {product.product_quantity <= 0 && (
              <div className="out-of-stock-overlay">
                <span className="blinking-text">{t('Out of Stock')}</span>
              </div>
            )}
            <img src={product.product_image} alt={product.product_name.en} className="product-image" />
            <h3 className="product-name">{t(product.product_name.en)}</h3>
            <p className="product-price">₹{product.product_price}</p>
            <button
              className="add-to-cart-button"
              disabled={product.product_quantity <= 0}
              onClick={(e) => handleAddToCartClick(e, product._id)}
            >
              {t('Add to Cart')}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;