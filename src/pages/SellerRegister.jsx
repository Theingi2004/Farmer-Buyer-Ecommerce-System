import React, { useState } from "react";
import "../assets/css/SellerRegister.css";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function SellerRegister() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        password: "",
        confirmPassword: "",
        address: "",
        description: "",
        role: "",
        farmImage: null,
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRoleChange = (e) => {
        setFormData({ ...formData, role: e.target.value });
    };

    const handleImageChange = (e) => {
        setFormData({ ...formData, farmImage: e.target.files[0] });
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        // Password mismatch alert
        if (formData.password !== formData.confirmPassword) {
            Swal.fire({
                icon: "warning",
                title: "Passwords Do Not Match",
                text: "Please enter the same password in both fields.",
                confirmButtonColor: "#28a745",
            });
            return;
        }

        if (!formData.role) {
            Swal.fire({
                icon: "warning",
                title: "Select a Role",
                text: "Please choose Farmer or Agent.",
                confirmButtonColor: "#28a745",
            });
            return;
        }

        try {
            // Register supplier
            const registerResponse = await API.post("auth/supplier/register", {
                name: formData.name,
                phone: formData.phone,
                password: formData.password,
                address: formData.address,
                description: formData.description,
                supplierRole: formData.role.toUpperCase(),
            });

            // If phone number exists → backend returns 400
            if (registerResponse.status === 400) {
                Swal.fire({
                    icon: "error",
                    title: "Phone Already Exists",
                    text: "This phone number is already registered.",
                    confirmButtonColor: "#28a745",
                });
                return;
            }

            const supplierId = registerResponse.data.supplierId;
            const tempToken = registerResponse.data.tempToken;

            if (!supplierId || !tempToken) {
                Swal.fire({
                    icon: "error",
                    title: "Registration Failed",
                    text: "Server did not return required data.",
                    confirmButtonColor: "#28a745",
                });
                return;
            }

            // Upload image if available
            if (formData.farmImage) {
                const imageData = new FormData();
                imageData.append("imageFile", formData.farmImage);

                await API.post(`/suppliers/${supplierId}/imageUpload`, imageData, {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        "Authorization": `Bearer ${tempToken}`,
                    },
                });
            }

            // SUCCESS ALERT
            Swal.fire({
                icon: "success",
                title: "Registration Successful!",
                text: "Your seller account has been created.",
                confirmButtonColor: "#28a745",
            }).then(() => {
                navigate("/seller/sellerDashboard");
            });

            // Reset form
            setFormData({
                name: "",
                phone: "",
                password: "",
                confirmPassword: "",
                address: "",
                description: "",
                role: "",
                farmImage: null,
            });

        } catch (error) {
            // CHECK IF PHONE EXISTS
            if (error.response && error.response.status === 400) {
                Swal.fire({
                    icon: "error",
                    title: "Phone Already Exists",
                    text: "This phone number is already registered.",
                    confirmButtonColor: "#28a745",
                });
            } else {
                Swal.fire({
                    icon: "error",
                    title: "Registration Error",
                    text: "Something went wrong. Check console for details.",
                    confirmButtonColor: "#28a745",
                });
            }

            console.error("Registration Error:", error.response || error);
        }
    };

    return (
        <div className="register-bg">
            <div className="register-card">
                <h2 className="text-center mb-3">Seller Registration</h2>
                <form onSubmit={handleRegister}>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label>Name</label>
                            <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label>Phone Number</label>
                            <input type="text" name="phone" className="form-control" value={formData.phone} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="mb-2">
                        <label>Address</label>
                        <input type="text" name="address" className="form-control" value={formData.address} onChange={handleChange} required />
                    </div>

                    <div className="mb-3">
                        <label>Farm Image (optional)</label>
                        <input type="file" name="farmImage" className="form-control" onChange={handleImageChange} accept="image/*" />
                    </div>

                    <div className="mb-2">
                        <label>Description</label>
                        <input type="text" name="description" className="form-control" value={formData.description} onChange={handleChange} required />
                    </div>

                    <div className="row mb-2">
                        <label className="d-block">Role</label>
                        <div className="form-check form-check-inline">
                            <input className="form-check-input" type="radio" name="role" value="FARMER" checked={formData.role === "FARMER"} onChange={handleRoleChange} />
                            <label className="form-check-label">Farmer</label>
                        </div>
                        <div className="form-check form-check-inline">
                            <input className="form-check-input" type="radio" name="role" value="AGENT" checked={formData.role === "AGENT"} onChange={handleRoleChange} />
                            <label className="form-check-label">Agent</label>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label>Password</label>
                            <input type="password" name="password" className="form-control" value={formData.password} onChange={handleChange} required />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label>Re-enter Password</label>
                            <input type="password" name="confirmPassword" className="form-control" value={formData.confirmPassword} onChange={handleChange} required />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-success w-100 mt-2">Register as Seller</button>
                </form>
            </div>
        </div>
    );
}

export default SellerRegister;
