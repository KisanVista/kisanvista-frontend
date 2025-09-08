
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { t, getCurrentLang } from "../i18n";
import "./ProductList.css";
import { useParams } from "react-router-dom";
import productImages from '../assets/eCommerce/products/productImages';
import './ProductDetail.css';
import shareIcon from '../assets/eCommerce/products/share.png';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [showSharePopup, setShowSharePopup] = useState(false);

  // AI insights states
  const [aiInsights, setAiInsights] = useState(null);
  const [isAILoading, setIsAILoading] = useState(false);
  const [aiError, setAiError] = useState(null);
  const [showAISection, setShowAISection] = useState(false);

  const aiInsightsRef = useRef(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:5000/api/product/${id}`);
        const imageName = response.data.product_image.split('.')[0];
        const productWithImage = {
          ...response.data,
          product_image: productImages[imageName],
        };
        setProduct(productWithImage);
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

  const productUsageInstructions = product?.usage_instructions || [];
  const cropSuitability = product?.crop_suitability || [];
  const technicalSpecifications = product?.technical_specifications || [];

  const handleShareClick = async () => {
    setShowSharePopup(!showSharePopup);
    if (showSharePopup) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: t(product.product_name[getCurrentLang()] || product.product_name.en),
          text: t('Check out this product on KisanVista:'),
          url: window.location.href,
        });
      } catch {
        // fail silently
      } finally {
        setShowSharePopup(false);
      }
    }
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    alert(t('Link copied to clipboard!'));
    setShowSharePopup(false);
  };

  // AI Insights boxes rendering
  const AiInsightsBoxes = ({ insights }) => {
    if (!insights) return null;

    const sections = [
      { key: "applicationTips", title: "Application Tips" },
      { key: "uses", title: "Uses" },
      { key: "methodOfApplication", title: "Method of Application" },
      { key: "safetyPrecautions", title: "Safety Precautions" },
      { key: "suitablePlants", title: "Suitable Plants" }
    ];

    return (
      <>
        {sections.map(({ key, title }) => (
          insights[key] && (
            <div key={key} className="details-card">
              <h3>{t(title)}</h3>
              <ul>
                {insights[key].map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </div>
          )
        ))}
      </>
    );
  };

  const handleAiInsightsClick = async () => {
    setShowAISection(true);
    if (aiInsightsRef.current) {
      aiInsightsRef.current.scrollIntoView({ behavior: 'smooth' });
    }
    setIsAILoading(true);
    setAiError(null);
    setAiInsights(null);

    try {
      const response = await axios.post(`http://localhost:5000/api/product/ai-insights`, {
        productName: product.product_name.en,
        productCategory: product.product_category.en,
        userLocation: 'Chikkaballapur, Karnataka',
        productDescription: product.product_description.en
      });

      // Handle raw JSON or already parsed
      let parsedInsights;
      if (typeof response.data.insights === 'string') {
        try {
          parsedInsights = JSON.parse(response.data.insights);
        } catch (parseError) {
          setAiError('Invalid insight format received.');
          setIsAILoading(false);
          return;
        }
      } else {
        parsedInsights = response.data.insights;
      }

      setAiInsights(parsedInsights);
    } catch (err) {
      console.error('Error fetching AI insights:', err);
      setAiError('Failed to load AI insights. Please try again later.');
    } finally {
      setIsAILoading(false);
    }
  };

  if (loading) return <div className="loading-message">{t('Loading product details...')}</div>;
  if (error) return <div className="error-message">{t(error)}</div>;
  if (!product) return <div className="no-products-message">{t('Product details are unavailable.')}</div>;

  const currentLang = getCurrentLang();
  const productName = product.product_name[currentLang] || product.product_name.en;
  const productDescription = product.product_description[currentLang] || product.product_description.en;
  const productCategory = product.product_category[currentLang] || product.product_category.en;
  const isOutOfStock = product.product_quantity <= 0;

  return (
    <>
      <div className="product-detail-container">
        <div className="product-image-section">
          <div className="image-container">
            <img src={product.product_image} alt={product.product_name.en} className="main-product-image" />
            <img src={shareIcon} alt="share icon" className="share-icon" onClick={handleShareClick} />
          </div>
          {showSharePopup && (
            <div className="share-popup">
              <button onClick={handleCopyToClipboard}>{t('Copy Link')}</button>
              <button onClick={() => window.open(`whatsapp://send?text=${t('Check out this product!')} ${window.location.href}`)}>{t('Share on WhatsApp')}</button>
            </div>
          )}
        </div>

        <div className="product-info-section">
          <h1 className="product-title">{t(productName)}</h1>
          <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"></link>
          <span> 4.0 </span>
          <span className="fa fa-star checked"></span>
          <span className="fa fa-star checked"></span>
          <span className="fa fa-star checked"></span>
          <span className="fa fa-star checked"></span>
          <span className="fa fa-star"> </span>
          <span>   </span>
          <span className="ratings" >128 ratings</span>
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
        </div>

        <div className="product-purchase-section">
          <div className="price-box">
            <span className="price">₹{product.product_price}</span>
          </div>
          <div className="delivery-info">
            <p className="delivery-time">{t('FREE delivery')}: {t('Monday, September 15')}</p>
            <p className="location-info">{t('Delivering to Chikkaballapur 562104')} - <a href="#">{t('Update location')}</a></p>
          </div>
          <div className="shipping-details">
            <p><strong>{t('Delivered by')}</strong><br />KisanVista</p>
            <p><strong>{t('Sold by')}</strong><br />RRR-STORE</p>
          </div>
          <hr />
          <div className="quantity-selector">
            <label htmlFor="quantity">{t('Quantity')}:</label>
            <div className="quantity-controls">
              <button onClick={() => setQuantity(prev => Math.max(1, prev - 1))}>-</button>
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                min="1"
              />
              <button onClick={() => setQuantity(prev => prev + 1)}>+</button>
            </div>
          </div>
          <button className="add-to-cart-btn" disabled={isOutOfStock}>{t('Add to Cart')}</button>
          <button className="buy-now-btn" disabled={isOutOfStock}>{t('Buy Now')}</button>
        </div>
      </div>

      <div className="product-details-section">
        <div className="details-header">
          <h2>{t('More Details')}</h2>
        </div>
        {productUsageInstructions.length > 0 && (
          <div className="details-card">
            <h3>{t('Usage Instructions')}</h3>
            <ul>
              {productUsageInstructions.map((instruction, index) => (
                <li key={`usage-${index}`}>{t(instruction)}</li>
              ))}
            </ul>
          </div>
        )}
        {cropSuitability.length > 0 && (
          <div className="details-card">
            <h3>{t('Crop Suitability')}</h3>
            <ul>
              {cropSuitability.map((suitability, index) => (
                <li key={`crop-${index}`}>{t(suitability)}</li>
              ))}
            </ul>
          </div>
        )}
        {technicalSpecifications.length > 0 && (
          <div className="details-card">
            <h3>{t('Technical Specifications')}</h3>
            <ul>
              {technicalSpecifications.map((spec, index) => (
                <li key={`spec-${index}`}>{t(spec)}</li>
              ))}
            </ul>
          </div>
        )}
        {!productUsageInstructions.length && !cropSuitability.length && !technicalSpecifications.length && (
          <p className="no-details-message">{t('No additional details available for this product.')}</p>
        )}
      </div>

      <div className="ai-insights-section" ref={aiInsightsRef}>
        <div className="ai-header-row">
          <span className="ai-header-title">{t('Ask AI ->  ')}</span>
          <button className="ai-insights-button glowing-button" onClick={handleAiInsightsClick}>
            {t('AI Insights')}
          </button>
        </div>

        {!showAISection && (
          <p style={{ marginBottom: "20px" }}>{t('Click "AI Insights" above to get detailed advice.')}</p>
        )}

        {showAISection && (
          <AiInsightsBoxes insights={aiInsights} />
        )}

        {isAILoading && (
          <p className="ai-loading-message">{t('Generating insights...')}</p>
        )}

        {aiError && (
          <p className="ai-error-message">{t(aiError)}</p>
        )}
      </div>
    </>
  );
};

export default ProductDetail;







// import React, { useState, useEffect, useRef } from "react";
// import axios from "axios";
// import { t, getCurrentLang } from "../i18n";
// import "./ProductList.css";
// import { useParams } from "react-router-dom";
// import productImages from '../assets/eCommerce/products/productImages';
// import './ProductDetail.css';
// import shareIcon from '../assets/eCommerce/products/share.png';

// const ProductDetail = () => {
//   const { id } = useParams();
//   const [product, setProduct] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [quantity, setQuantity] = useState(1);
//   const [showSharePopup, setShowSharePopup] = useState(false);

//   // States for AI Insights
//   const [aiInsights, setAiInsights] = useState(null);
//   const [isAILoading, setIsAILoading] = useState(false);
//   const [aiError, setAiError] = useState(null);
//   const [showAISection, setShowAISection] = useState(false);

//   // Ref for AI Insights section to scroll into view
//   const aiInsightsRef = useRef(null);

//   useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         setLoading(true);
//         const response = await axios.get(`http://localhost:5000/api/product/${id}`);
//         const imageName = response.data.product_image.split('.')[0];
//         const productWithImage = {
//           ...response.data,
//           product_image: productImages[imageName],
//         };
//         setProduct(productWithImage);
//         setLoading(false);
//       } catch (err) {
//         if (err.response && err.response.status === 404) {
//           setError('Product not found.');
//         } else {
//           setError('An error occurred while fetching product details.');
//         }
//         setLoading(false);
//       }
//     };
//     fetchProduct();
//   }, [id]);

//   // Get dynamic details
//   const productUsageInstructions = product?.usage_instructions || [];
//   const cropSuitability = product?.crop_suitability || [];
//   const technicalSpecifications = product?.technical_specifications || [];

//   const handleShareClick = async () => {
//     setShowSharePopup(!showSharePopup);
//     if (showSharePopup) {
//       return;
//     }
//     if (navigator.share) {
//       try {
//         await navigator.share({
//           title: t(product.product_name[getCurrentLang()] || product.product_name.en),
//           text: t('Check out this product on KisanVista:'),
//           url: window.location.href,
//         });
//       } catch (error) {
//         console.error('Sharing failed:', error);
//       } finally {
//         setShowSharePopup(false);
//       }
//     } else {
//       setShowSharePopup(!showSharePopup);
//     }
//   };

//   const handleCopyToClipboard = () => {
//     navigator.clipboard.writeText(window.location.href);
//     alert(t('Link copied to clipboard!'));
//     setShowSharePopup(false);
//   };


//   // Only fetch insights when button is clicked
//   const handleAiInsightsClick = async () => {
//     setShowAISection(true);
//     if (aiInsightsRef.current) {
//       aiInsightsRef.current.scrollIntoView({ behavior: 'smooth' });
//     }
//     setIsAILoading(true);
//     setAiError(null);
//     setAiInsights(null);
//     try {
//       const response = await axios.post(`http://localhost:5000/api/product/ai-insights`, {
//         productName: product.product_name.en,
//         productCategory: product.product_category.en,
//         userLocation: 'Chikkaballapur, Karnataka',
//       });
//       // Parse the JSON string response from Gemini
//       const parsedInsights = typeof response.data.insights === 'string'
//         ? JSON.parse(response.data.insights)
//         : response.data.insights;
//       setAiInsights(parsedInsights);
//     } catch (err) {
//       console.error('Error fetching AI insights:', err);
//       setAiError('Failed to load AI insights. Please try again later.');
//     } finally {
//       setIsAILoading(false);
//     }
//   };

//   if (loading) return <div className="loading-message">{t('Loading product details...')}</div>;
//   if (error) return <div className="error-message">{t(error)}</div>;
//   if (!product) return <div className="no-products-message">{t('Product details are unavailable.')}</div>;

//   const currentLang = getCurrentLang();
//   const productName = product.product_name[currentLang] || product.product_name.en;
//   const productDescription = product.product_description[currentLang] || product.product_description.en;
//   const productCategory = product.product_category[currentLang] || product.product_category.en;
//   const isOutOfStock = product.product_quantity <= 0;

//   // Component to render each AI Insights section box
//   const AiInsightsBoxes = ({ insights }) => {
//     if (!insights) return null;

//     const sections = [
//       { key: "applicationTips", title: "Application Tips" },
//       { key: "uses", title: "Uses" },
//       { key: "methodOfApplication", title: "Method of Application" },
//       { key: "safetyPrecautions", title: "Safety Precautions" },
//       { key: "suitablePlants", title: "Suitable Plants" }
//     ];

//     return (
//       <>
//         {sections.map(({ key, title }) => (
//           insights[key] && (
//             <div key={key} className="details-card">
//               <h3>{t(title)}</h3>
//               <ul>
//                 {insights[key].map((point, index) => (
//                   <li key={index}>{point}</li>
//                 ))}
//               </ul>
//             </div>
//           )
//         ))}
//       </>
//     );
//   };

//   return (
//     <>
//       <div className="product-detail-container">
//         {/* LEFT SECTION: Product Image */}
//         <div className="product-image-section">
//           <div className="image-container">
//             <img src={product.product_image} alt={product.product_name.en} className="main-product-image" />
//             <img src={shareIcon} alt="share icon" className="share-icon" onClick={handleShareClick} />
//           </div>
//           {showSharePopup && (
//             <div className="share-popup">
//               <button onClick={handleCopyToClipboard}>{t('Copy Link')}</button>
//               <button onClick={() => window.open(`whatsapp://send?text=${t('Check out this product!')} ${window.location.href}`)}>{t('Share on WhatsApp')}</button>
//             </div>
//           )}
//         </div>

//         {/* MIDDLE SECTION: Product Details */}
//         <div className="product-info-section">
//           <h1 className="product-title">{t(productName)}</h1>
//           {/* <p>Ratings</p> */}
//           {/* <!-- Add icon library --> */}
//           <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"></link>
//           <span> 4.0 </span>
//           <span className="fa fa-star checked"></span>
//           <span className="fa fa-star checked"></span>
//           <span className="fa fa-star checked"></span>
//           <span className="fa fa-star checked"></span>
//           <span className="fa fa-star"> </span>
//           <span>   </span>
//           <span className="ratings" >128 ratings</span>
//           <p className="product-brand">{t('Brand')}: {product.product_brand}</p>
//           <p className="product-category">{t('Category')}: {t(productCategory)}</p>
//           <div className="product-price">
//             <span>₹{product.product_price}</span>
//           </div>
//           <p className="product-description">{t(productDescription)}</p>
//           <div className="availability-status">
//             {isOutOfStock ? (
//               <span className="out-of-stock-label">{t('Out of Stock')}</span>
//             ) : (
//               <span className="in-stock-label">{t('In Stock')}</span>
//             )}
//           </div>
//         </div>

//         {/* RIGHT SECTION: Purchase Box */}
//         <div className="product-purchase-section">
//           <div className="price-box">
//             <span className="price">₹{product.product_price}</span>
//           </div>
//           <div className="delivery-info">
//             <p className="delivery-time">{t('FREE delivery')}: {t('Monday, September 15')}</p>
//             <p className="location-info">{t('Delivering to Chikkaballapur 562104')} - <a href="#">{t('Update location')}</a></p>
//           </div>
//           <div className="shipping-details">
//             <p><strong>{t('Delivered by')}</strong><br />KisanVista</p>
//             <p><strong>{t('Sold by')}</strong><br />RRR-STORE</p>
//           </div>
//           <hr />
//           <div className="quantity-selector">
//             <label htmlFor="quantity">{t('Quantity')}:</label>
//             <div className="quantity-controls">
//               <button onClick={() => setQuantity(prev => Math.max(1, prev - 1))}>-</button>
//               <input
//                 type="number"
//                 id="quantity"
//                 name="quantity"
//                 value={quantity}
//                 onChange={(e) => setQuantity(Number(e.target.value))}
//                 min="1"
//               />
//               <button onClick={() => setQuantity(prev => prev + 1)}>+</button>
//             </div>
//           </div>
//           <button className="add-to-cart-btn" disabled={isOutOfStock}>{t('Add to Cart')}</button>
//           <button className="buy-now-btn" disabled={isOutOfStock}>{t('Buy Now')}</button>
//         </div>
//       </div>

//       {/* MORE DETAILS SECTION (moved outside the flex container) */}
//       <div className="product-details-section">
//         <div className="details-header">
//           <h2>{t('More Details')}</h2>
//         </div>
//         {/* Render dynamic "Usage Instructions" */}
//         {productUsageInstructions.length > 0 && (
//           <div className="details-card">
//             <h3>{t('Usage Instructions')}</h3>
//             <ul>
//               {productUsageInstructions.map((instruction, index) => (
//                 <li key={`usage-${index}`}>{t(instruction)}</li>
//               ))}
//             </ul>
//           </div>
//         )}
//         {/* Render dynamic "Crop Suitability" */}
//         {cropSuitability.length > 0 && (
//           <div className="details-card">
//             <h3>{t('Crop Suitability')}</h3>
//             <ul>
//               {cropSuitability.map((suitability, index) => (
//                 <li key={`crop-${index}`}>{t(suitability)}</li>
//               ))}
//             </ul>
//           </div>
//         )}
//         {/* Render dynamic "Technical Specifications" */}
//         {technicalSpecifications.length > 0 && (
//           <div className="details-card">
//             <h3>{t('Technical Specifications')}</h3>
//             <ul>
//               {technicalSpecifications.map((spec, index) => (
//                 <li key={`spec-${index}`}>{t(spec)}</li>
//               ))}
//             </ul>
//           </div>
//         )}
//         {!productUsageInstructions.length && !cropSuitability.length && !technicalSpecifications.length && (
//           <p className="no-details-message">{t('No additional details available for this product.')}</p>
//         )}
//       </div>

//       {/* AI Insights Section */}
//       <div className="ai-insights-section" ref={aiInsightsRef}>
//         <div className="ai-header-row">
//         <span className="ai-header-title">{t('Ask AI ->  ')}</span>
//         <button className="ai-insights-button glowing-button" onClick={handleAiInsightsClick}>
//             {t('AI Insights')}
//         </button>
//         </div>

//         {/* Only show the prompt to click until the section is revealed */}
//         {!showAISection && (
//           <p style={{ marginBottom: "20px" }}>{t('Click "AI Insights" above to get detailed advice.')}</p>
//         )}
//         {/* Show AI insights card only after button is clicked */}
//         {!showAISection && (
//           <p style={{ marginBottom: "20px" }}>{t('Click "AI Insights" above to get detailed advice.')}</p>
//         )}

//         {showAISection && (
//           <AiInsightsBoxes insights={aiInsights} />
//         )}

//         {isAILoading && (
//           <p className="ai-loading-message">{t('Generating insights...')}</p>
//         )}

//         {aiError && (
//           <p className="ai-error-message">{t(aiError)}</p>
//         )}
//       </div>
//     </>
//   );
// };

// export default ProductDetail;

