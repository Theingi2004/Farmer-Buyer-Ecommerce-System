import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../../api/axios";
import { Link } from "react-router-dom";

function ProductByCategory() {
    const [products, setProducts] = useState([]);
    const { slug } = useParams(); // categoryId from URL

    const fetchProductsByCategory = async () => {
        try {
            const response = await API.get(`/products/categoryId/${slug}`);
            setProducts(Array.isArray(response.data) ? response.data : [response.data]);
        } catch (err) {
            console.error("Error fetching products:", err);
            setProducts([]);
        }
    };

    useEffect(() => {
        fetchProductsByCategory();
    }, [slug]);

    return (
        <div className="container mt-4">
            <h2 className="text-success mb-4">Products</h2>

            <div className="row">
                {products.length === 0 && (
                    <h4 className="text-center text-muted">No products found</h4>
                )}

                {products.map(item => (
                    <div className="col-md-3 mb-4" key={item.productId}>
                        <div className="card shadow-sm">
                            <img
                                src={`${item.image}`}
                                className="card-img-top"
                                height="150"
                                alt={item.name}
                                style={{ objectFit: "cover" }}
                            />
                            <div className="card-body">
                                <h6 className="text-primary">{item.name}</h6>
                                <p className="text-danger fw-bold">{item.price} MMK</p>

                                <Link
                                    className="btn btn-dark btn-sm"
                                    to={`/products/detail/${item.productId}`}
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductByCategory;
