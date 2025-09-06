import React, { useState, useEffect } from "react";
import axios from "axios";
import { t, getCurrentLang} from "../i18n";
import "./ProductList.css";
import { useParams} from "react-router-dom";
import productImages from '../assets/eCommerce/products/productImages';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams(); // Get the product ID from the URL
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:5000/api/product/${id}`);

        // find the image from the imported map based on the image filename
        const imageName = response.data.product_image.split('.')[0];
        const productsWithImage = {
            ...response.data,
            product_image: productImages[imageName]
        };

    setProduct(productsWithImage);
        setLoading(false);
      } catch (err) {
        if (err.response && err.response.status === 404) {
          setError('Product not found.');
        } else {
          setError('An error occurred while fetching product details.');
        }
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="loading-message">Loading product details...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  if (!product) {
    return <div className="no-products-message">Product details are unavailable.</div>;
  }

  // Get current language to display correct name and description
  const currentLang = getCurrentLang();
  const productName = product.product_name[currentLang] || product.product_name.en;
  const productDescription = product.product_description[currentLang] || product.product_description.en;
  const productCategory = product.product_category[currentLang] || product.product_category.en;
  const isOutOfStock = product.product_quantity <= 0;

  return (
    <div className="product-detail-container">
      <div className="product-image-section">
        <img src={product.product_image} alt={product.product_name.en} className="main-product-image" />
      </div>
      <div className="product-info-section">
        <h1 className="product-title">{t(productName)}</h1>
        <p className="product-brand">{t('Brand')}: {product.product_brand}</p>
        <p className="product-category">{t('Category')}: {t(productCategory)}</p>
        <div className="product-price">
          <span>₹{product.product_price}</span>
        </div>
        <p className="product-description">{t(productDescription)}</p>

        <div className="availability-status">
          {isOutOfStock ? (
            <span className="out-of-stock-label">{t('Out of Stock')}</span>
          ) : (
            <span className="in-stock-label">{t('In Stock')}</span>
          )}
        </div>

        <div className="action-buttons">
          <button className="add-to-cart-btn" disabled={isOutOfStock}>
            {t('Add to Cart')}
          </button>
          <button className="buy-now-btn" disabled={isOutOfStock}>
            {t('Buy Now')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;