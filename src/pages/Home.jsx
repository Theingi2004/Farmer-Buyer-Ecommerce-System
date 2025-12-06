import Product from "../feature/products/products";
import Carousel from "../feature/carousel/Carousel";
import Category from "../feature/categories/Category";
function Home() {
    return (
        <>
            <Carousel></Carousel>
            <Product></Product>
            <Category></Category>
        </>
    )
}

export default Home;
