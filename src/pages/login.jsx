import React, { useState } from "react";
import "../assets/css/login.css";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        phone: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            // Login supplier
            const registerResponse = await API.post("auth/supplier/login", {
                phone: formData.phone,
                password: formData.password
            });

            const supplierId = registerResponse.data.supplierId;
            console.log("supplierId from login "+supplierId)
            const token = registerResponse.data.token;


            if (!supplierId || !token) {
                Swal.fire({
                    icon: "error",
                    title: "Registration Failed",
                    text: "Server did not return required data.",
                    confirmButtonColor: "#28a745",
                });
                return;
            }
            Swal.fire({
                icon: "success",
                title: "Login Successful!",
                text: "Your account has been created.",
                confirmButtonColor: "#28a745",
            }).then(() => {
                localStorage.setItem("supplierId",supplierId)
                localStorage.setItem("token",token)
                navigate("/seller/sellerDashboard");
            });

            setFormData({
                phone: "",
                password: ""
            });
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Registration Error",
                text: "Something went wrong. Check console for details.",
                confirmButtonColor: "#28a745",
            });
            console.error("Login Error:", error.response || error);
        }
    };

    return (
        <div className="register-bg">
            <div className="register-card">
                <h2 className="text-center mb-3">Login</h2>
                <form onSubmit={handleLogin}>
                    <div className="row">
                        <div className="col-md-12 mb-3">
                            <label>Phone Number</label>
                            <input type="text" name="phone" className="form-control" value={formData.phone} onChange={handleChange} required />
                        </div>
                        <div className="col-md-12 mb-3">
                            <label>Password</label>
                            <input type="password" name="password" className="form-control" value={formData.password} onChange={handleChange} required />
                        </div>
                    </div>
                    <button type="submit" className="btn btn-success w-100 mt-2">Login</button>
                </form>
            </div>
        </div>
    );
}

export default Login;
