import { Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import ProductByCategory from "./feature/products/productByCategory";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import ProductDetails from "./feature/products/ProductDetails";
import SellerRegister from "./pages/SellerRegister";
import SellerDashboard from "./feature/seller/SellerDashboard";
import BuyerRegister from "./pages/BuyerRegister";
import AddProductForm from "./feature/seller/AddProductForm";
import Login from "./pages/login";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Layout/>}>
                <Route index element={<Home />} />
                <Route path="/home" element={<Home></Home>}></Route>
                <Route path="/category/:slug" element={<ProductByCategory></ProductByCategory>}></Route>
                <Route path="/products/detail/:id" element={<ProductDetails></ProductDetails>}></Route>
                <Route path="/sellerRegister" element={<SellerRegister></SellerRegister>}></Route>
                <Route path="/seller/sellerDashboard" element={<SellerDashboard></SellerDashboard>}></Route>
                <Route path="/buyerRegister" element={<BuyerRegister></BuyerRegister>}></Route>
                <Route path="/login" element={<Login></Login>}></Route>
                <Route path="/seller/addProductForm" element={<AddProductForm></AddProductForm>}></Route>
            </Route>
        </Routes>
    );
}
export default App;
