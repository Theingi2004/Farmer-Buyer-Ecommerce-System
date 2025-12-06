import React, { useState } from "react";
import "../assets/css/SellerRegister.css";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function BuyerRegister() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        password: "",
        confirmPassword: "",
        address: "",
        description: ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        setFormData({ ...formData, farmImage: e.target.files[0] });
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            Swal.fire({
                icon: "warning",
                title: "Passwords Do Not Match",
                text: "Please enter the same password in both fields.",
                confirmButtonColor: "#28a745",
            });
            return;
        }

        try {
            // Register supplier
            const registerResponse = await API.post("auth/user/register", {
                name: formData.name,
                phone: formData.phone,
                password: formData.password,
                address: formData.address,
                description: formData.description,
                // supplierRole: formData.role.toUpperCase(),
            });

            if (registerResponse.status === 400) {
                Swal.fire({
                    icon: "error",
                    title: "Phone Already Exists",
                    text: "This phone number is already registered.",
                    confirmButtonColor: "#28a745",
                });
                return;
            }

            const userId = registerResponse.data.userId;
            const tempToken = registerResponse.data.tempToken;

            if (!userId || !tempToken) {
                Swal.fire({
                    icon: "error",
                    title: "Registration Failed",
                    text: "Server did not return required data.",
                    confirmButtonColor: "#28a745",
                });
                return;
            }

            // // Upload image if available
            // if (formData.farmImage) {
            //     const imageData = new FormData();
            //     imageData.append("imageFile", formData.farmImage);

            //     await API.post(`/users/${id}/imageUpload`, imageData, {
            //         headers: {
            //             "Content-Type": "multipart/form-data",
            //             "Authorization": `Bearer ${tempToken}`,
            //         },
            //     });
            // }

            Swal.fire({
                icon: "success",
                title: "Registration Successful!",
                text: "Your account has been created.",
                confirmButtonColor: "#28a745",
            }).then(() => {
                navigate("/home");
            });

            setFormData({
                name: "",
                phone: "",
                password: "",
                confirmPassword: "",
                address: "",
                description: ""
            });

        } catch (error) {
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
                <h2 className="text-center mb-3">Buyer Registration</h2>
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

                    <button type="submit" className="btn btn-success w-100 mt-2">Register as Buyer</button>
                </form>
            </div>
        </div>
    );
}

export default BuyerRegister;
