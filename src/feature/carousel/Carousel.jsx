import { Form } from 'react-router-dom';
import image1 from '../../assets/images/1.jpg';
import image2 from '../../assets/images/2.jpg';
import delivery from '../../assets/images/delivery.jpg'
function Carousel() {
    return (
        <>
            <div
                id="carouselExampleCaptions"
                className="carousel slide"
                data-bs-ride="carousel"
                data-bs-interval="3000"   // Auto slide every 3s
            >
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active"></button>
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1"></button>
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2"></button>
                </div>

                <div className="carousel-inner">

                    {/* Slide 1 */}
                    <div className="carousel-item active">
                        <img src={image1} className="d-block w-100" style={{ height: "600px", objectFit: "cover" }} alt="banner" />
                        <div className="carousel-caption d-flex flex-column justify-content-center align-items-center h-100">
                            <h1 style={{ fontSize: "60px", fontWeight: "bold" }}>100% FRESH AND ORGANIC FRUITS</h1>
                            <p style={{ fontSize: "30px", fontWeight: "bold" }}>WE DELIVER ORGANIC VEGETABLES AND FRUITS</p>
                        </div>
                    </div>

                    {/* Slide 2 */}
                    <div className="carousel-item">
                        <img src={image2} className="d-block w-100" style={{ height: "600px", objectFit: "cover" }} alt="banner" />
                        <div className="carousel-caption d-flex flex-column justify-content-center align-items-center h-100">
                            <h2 style={{ fontSize: "60px", fontWeight: "bold" }}>WE SERVE FRESH VEGETABLES AND FRUITS</h2>
                            <p style={{ fontSize: "30px", fontWeight: "bold" }}>Healthy food straight to your home.</p>
                        </div>
                    </div>

                    {/* Slide 3 */}
                    <div className="carousel-item">
                        <img src={delivery} className="d-block w-100" style={{ height: "600px", objectFit: "cover" }} alt="banner" />
                        <div className="carousel-caption d-flex flex-column justify-content-center align-items-center h-100">
                            <h2 style={{ fontSize: "60px", fontWeight: "bold" }}>DELIVERED RIGHT TO YOUR DOORSTEP</h2>
                            <p style={{ fontSize: "30px", fontWeight: "bold" }}>Fresh harvest for your healthy lifestyle.</p>
                        </div>
                    </div>
                </div>

                {/* Controls */}
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon"></span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
                    <span className="carousel-control-next-icon"></span>
                </button>
            </div>
        </>
    )
}
export default Carousel;