import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../api/axios";
import "../../assets/css/ProductDetails.css";

const ProductDetails = () => {
    const { id } = useParams();   

    const [product, setProduct] = useState(null);
    const [address, setAddress] = useState("");
    const [seller, setSeller] = useState(null);
    const [quantity, setQuantitiy] = useState(1);  // <-- FIX

    const fetchProduct = async () => {
        try {
            const response = await API.get(`/products/${id}`);
            setProduct(response.data);
            console.log(response);
        } catch (error) {
            console.error("Error fetching product details:", error);
        }
    };

    useEffect(() => {
        fetchProduct();
    }, [id]);

    // <-- MUST come after hooks
    if (!product) return <h3 className="text-center mt-5">Loading...</h3>;

    const increaseQty = () => {
        setQuantitiy(prev => prev + 1);
    };

    const decreaseQty = () => {
        setQuantitiy(prev => prev > 1 ? prev - 1 : 1);
    };

    return (
        <div className="product-details-page">
            <div className="main-content-area">
                <div className="product-image-gallery">
                    <div className="image-container">
                        <img
                            src={product?.image}
                            alt={product?.name}
                            className="main-product-image"
                        />
                    </div>
                </div>

                <div className="product-info-panel">
                    <h3>{product.name}</h3>

                    <div className="rating">
                        ⭐⭐⭐⭐⭐ {product.rating ?? "4.9"} out of 5
                    </div>

                    <p className="price">
                        <strong>{product.price} MMK / {product.unit ?? "kg"}</strong>
                    </p>

                    <div className="quantity-selector">
                        <button onClick={decreaseQty}>-</button>
                        <input type="number" value={quantity} readOnly />
                        <button onClick={increaseQty}>+</button>
                    </div>

                    <div className="details-section">
                        <p><strong>Description:</strong> {product.description}</p>
                        <p><strong>Stock:</strong> {product.stock}</p>
                    </div>

                    <div className="action-buttons">
                        <button className="btn-buy-now">Buy Now</button>
                        <button className="btn-add-to-cart">Add to Cart</button>
                    </div>
                </div>
            </div>

            <div className="side-info-area">
                <div className="delivery-info-panel panel-box">
                    <h3>Delivery</h3>

                    <div className="info-row">
                        <p>📍 Delivery Address</p>
                        <p className="fw-bold text-success">{address || "No address set"}</p>
                        <a href="#change">Change</a>
                    </div>
                </div>

                <div className="seller-shop-panel panel-box">
                    <h3>Seller Shop</h3>
                    <div className="seller-rating">
                        🏬 ⭐⭐⭐⭐⭐ {seller?.rating ?? "4.9"} out of 5
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
