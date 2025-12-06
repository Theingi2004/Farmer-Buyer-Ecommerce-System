import React, { useState, useEffect } from 'react';
import { FaArrowLeft } from 'react-icons/fa'; 
const BASE_API_URL = 'http://localhost:8080/api/products';


const AddProductForm = ({ initialData, onCancel, onProductAdded, onProductUpdated }) => {
    
    const isEditMode = initialData != null && initialData.id != null;
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        category: '',
        price: '',
        quantity: '',
        unitPrice: '/kg', 
        unitQuantity: 'kg', 
        imageFile: null
    });

    useEffect(() => {
        if (isEditMode) {
            setFormData({
                name: initialData.name || '',
                category: initialData.category || '', 
                price: initialData.price || '',
                quantity: initialData.available || '', 
                unitPrice: initialData.unit || '/kg', 
                unitQuantity: 'kg', 
                imageFile: null
            });
        } else {
             setFormData({
                name: '', category: '', price: '', quantity: '', 
                unitPrice: '/kg', unitQuantity: 'kg', imageFile: null
             });
        }
    }, [initialData, isEditMode]);


    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const postData = {
            id: isEditMode ? initialData.id : undefined, 
            name: formData.name,
            price: parseFloat(formData.price),
            unit: formData.unitPrice,
            available: parseInt(formData.quantity),
            rating: isEditMode ? initialData.rating : 5.0,
            sold: isEditMode ? initialData.sold : 0
        };

        const method = isEditMode ? 'PUT' : 'POST';
        const url = isEditMode ? `${BASE_API_URL}/${initialData.id}` : BASE_API_URL;

        try {
            const response = await fetch(url, {
                method: method, 
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(postData),
            });

            if (!response.ok) {
                throw new Error(`Failed to ${isEditMode ? 'update' : 'create'} product.`);
            }

            const result = await response.json();
            
            alert(`Product ${isEditMode ? 'updated' : 'added'} successfully!`);
            
            if (isEditMode) {
                onProductUpdated(result); 
            } else {
                onProductAdded(result); 
            }
            
        } catch (error) {
            console.error(`Error ${method} product:`, error);
            alert(`Operation failed: ${error.message}`);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: files ? files[0] : value
        }));
    };

    const formTitle = isEditMode ? 'Edit Product' : 'Add a New Product';
    const buttonText = isEditMode ? 'Save Changes' : 'Add Product';

    return (
        <div className="form-main-content">
            <header className="form-header">
                <button onClick={onCancel} className="back-btn" type="button">
                    <FaArrowLeft size={20} />
                </button>
                <h2>{formTitle}</h2> 
            </header>

            <form onSubmit={handleSubmit} className="product-form">
                {/* ... (Form fields remain the same) ... */}
                <div className="form-row">
                    <label htmlFor="name">Product Name</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                
                <div className="form-row">
                    <label htmlFor="category">Product Category</label>
                    <select id="category" name="category" value={formData.category} onChange={handleChange} required>
                        <option value="">-- Select --</option>
                        <option value="fruit">Fruits</option>
                        <option value="vegetable">Vegetables</option>
                        <option value="soil">Soil/Compost</option>
                    </select>
                </div>

                <div className="form-row form-inline">
                    <div className="form-col-price">
                        <label htmlFor="price">Price (Rs.)</label>
                        <input type="number" id="price" name="price" value={formData.price} onChange={handleChange} min="0" step="0.01" required />
                    </div>
                    <div className="form-col-unit">
                        <label htmlFor="unitPrice">Unit</label>
                        <select id="unitPrice" name="unitPrice" value={formData.unitPrice} onChange={handleChange}>
                            <option value="/kg">/kg</option>
                            <option value="/item">/item</option>
                            <option value="/dozen">/dozen</option>
                        </select>
                    </div>
                </div>

                <div className="form-row form-inline">
                     <div className="form-col-price">
                        <label htmlFor="quantity">Quantity Available</label>
                        <input type="number" id="quantity" name="quantity" value={formData.quantity} onChange={handleChange} min="0" required />
                    </div>
                    <div className="form-col-unit">
                         <label htmlFor="unitQuantity">Unit</label>
                         <select id="unitQuantity" name="unitQuantity" value={formData.unitQuantity} onChange={handleChange}>
                            <option value="kg">kg</option>
                            <option value="items">items</option>
                        </select>
                    </div>
                </div>

                <div className="form-row">
                    <label>Product Image</label>
                    <input type="file" id="imageFile" name="imageFile" onChange={handleChange} />
                </div>
                
                <div className="form-actions">
                    <button type="submit" className="add-product-btn" disabled={isSubmitting}>
                        {isSubmitting ? 'Processing...' : buttonText} 
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddProductForm;