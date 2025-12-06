import MenuBar from "./MenuBar";
import TopBar from "./TopBar";
import { Outlet } from "react-router-dom";
import Footer from "../pages/Footer";
function Layout() {
    return (
        <>
            <TopBar></TopBar>
            <MenuBar></MenuBar>
            <Outlet></Outlet>
            <Footer></Footer>
        </>
    )
}
export default Layout;