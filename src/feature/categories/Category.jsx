import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../api/axios";


function Category() {

    const [categories, setCatetgory] = useState([]);
    const fetchCategory = async () => {
        try {
            const response = await API.get(`/categories`);
            setCatetgory(Array.isArray(response.data) ? response.data : [response.data]);
        } catch (err) {
            console.error("Error fetching categories:", err);
            setCatetgory([]);
        }
    };

    useEffect(() => {
        fetchCategory();
    }, []);

    const primaryGreen = '#1b7a2b';
    const secondaryLight = '#dff2d8';

    const styles = {
        container: {
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundColor: secondaryLight,
            minHeight: '100vh',
            padding: '20px 0 100px 0',
            fontFamily: 'Arial, sans-serif',
        },
        headerSection: {
            textAlign: 'center',
            color: primaryGreen,
            padding: '40px 20px 60px 20px',
            marginBottom: '40px',
        },
        title: {
            fontSize: '2.5em',
            fontWeight: 'bold',
            marginBottom: '5px',
        },
        cardContainer: {
            display: 'flex',
            justifyContent: 'center',
            gap: '100px',
            flexWrap: 'wrap',
            padding: '0 20px',
        },
        cardWrapper: {
            width: '300px',
            textAlign: 'center',
            backgroundColor: secondaryLight,
            borderRadius: '15px',
            overflow: 'hidden',
            border: `1px solid ${secondaryLight}40`,
            cursor: "pointer",
            textDecoration: "none",
            color: "inherit",
        },
        cardImageFrame: { padding: '8px', background: 'white' },
        cardImage: {
            width: '100%',
            height: 'auto',
            aspectRatio: '1 / 1',
            objectFit: 'cover',
            borderRadius: '5px',
        },
        cardName: {
            fontSize: '1.2em',
            fontWeight: '600',
            padding: '15px',
            color: 'white',
            background: primaryGreen,
        }
    };

    const CategoryCard = ({ name, imageUrl, link }) => (
        <Link to={link} style={{ textDecoration: "none" }}>
            <div style={styles.cardWrapper}>
                <div style={styles.cardImageFrame}>
                    <img src={imageUrl ? `${imageUrl}` : '/uploads/placeholder.jpg'} alt={name} style={styles.cardImage} />
                </div>
                <div style={styles.cardName}>{name}</div>
            </div>
        </Link>
    );

    return (
        <div style={styles.container}>
            <div style={styles.headerSection}>
                <h1 style={styles.title}>Agricur</h1>
                <p>Your Trusted Partner in Agriculture Excellence</p>
            </div>
            <div style={styles.cardContainer}>
                {categories.map(cat => (
                    <CategoryCard
                        key={cat.categoryId}
                        name={cat.name}
                        imageUrl={cat.image}
                        link={`/category/${cat.categoryId}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Category;
