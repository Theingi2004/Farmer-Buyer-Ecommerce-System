import React from 'react';

// --- Import customer images here ---
// For now, I'll use placeholders. Replace these with your actual image imports.
import customer1 from '../assets/images/customer2.jpg'; // Example path
import customer2 from '../assets/images/customer4.jpg';
import customer3 from '../assets/images/customer3.jpg';

const Customer = () => {

    const primaryGreen = '#1b7a2b';     // Deep, rich green
    const secondaryLight = '#dff2d8';   // Very light mint green (used as background)

    // --- Dummy Testimonial Data ---
    const testimonialsData = [
        {
            id: 1,
            customerName: "Garreth Smith",
            customerImage: customer1, // Use imported image
            quote: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts."
        },
        {
            id: 2,
            customerName: "Garreth Smith",
            customerImage: customer2,
            quote: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts."
        },
        {
            id: 3,
            customerName: "Garreth Smith",
            customerImage: customer3,
            quote: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts."
        },
    ];

    // --- Component Styling ---
    const styles = {
        testimonialsSection: {
            backgroundColor: secondaryLight, // Light green background
            padding: '80px 40px',
            fontFamily: 'Arial, sans-serif',
            textAlign: 'center',
            color: '#333',
        },
        mainHeading: {
            fontSize: '2.8em',
            fontWeight: 'bold',
            marginBottom: '20px',
            color: '#333', // Dark text for heading
        },
        introText: {
            fontSize: '1.2em',
            lineHeight: '1.6',
            maxWidth: '800px',
            margin: '0 auto 60px auto', // Centered with bottom margin
            color: '#555',
        },
        testimonialGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', // Responsive grid
            gap: '60px', // Space between testimonial cards
            justifyContent: 'center',
        },
        testimonialCard: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
        },
        customerImageWrapper: {
            width: '120px',
            height: '120px',
            borderRadius: '50%', // Circular image
            overflow: 'hidden',
            marginBottom: '20px',
            boxShadow: '0 5px 15px rgba(0, 0, 0, 0.15)',
            border: `4px solid ${primaryGreen}80`, // Subtle border with primary green
        },
        customerImage: {
            width: '100%',
            height: '100%',
            objectFit: 'cover',
        },
        quoteIcon: {
            fontSize: '2em', // Larger quote icon
            color: primaryGreen, // Deep green for quote icon
            marginBottom: '10px',
            transform: 'rotate(180deg) scaleX(-1)', // Flip for opening quote
            display: 'inline-block', // Allows transformation
        },
        testimonialTextContainer: {
            backgroundColor: 'white', // White background for the text box
            padding: '30px',
            borderRadius: '10px',
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
            position: 'relative',
            marginTop: '-40px', // Pulls text box up behind the image
            width: 'calc(100% - 40px)', // Adjust width for padding
            maxWidth: '350px',
            zIndex: 0, // Ensure it's behind the image
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            minHeight: '200px', // Ensure consistent height
            justifyContent: 'space-between',
        },
        quoteMarkBottom: {
            fontSize: '2em', // Larger quote icon
            color: primaryGreen, // Deep green for quote icon
            marginTop: '10px',
            display: 'inline-block',
        },
        testimonialQuote: {
            fontSize: '1em',
            lineHeight: '1.6',
            color: '#555',
            marginBottom: '10px',
            flexGrow: 1, // Allows text to take up available space
        },
        customerName: {
            fontSize: '1.1em',
            fontWeight: 'bold',
            color: primaryGreen, // Customer name in deep green
            marginTop: '20px', // Space below the text box
        },
        // The green line next to the text
        quoteDivider: {
            height: '100%',
            width: '4px',
            backgroundColor: primaryGreen,
            marginRight: '15px',
        }
    };

    // --- Individual Testimonial Card Component ---
    const TestimonialCard = ({ customerName, customerImage, quote }) => (
        <div style={styles.testimonialCard}>
            <div style={{ position: 'relative', zIndex: 1 }}> {/* Image and quote icon layer */}
                <div style={styles.customerImageWrapper}>
                    <img src={customerImage} alt={customerName} style={styles.customerImage} />
                </div>
                {/* Position the quote icon directly below the image, within the image wrapper's flow */}
                <span style={{
                    ...styles.quoteIcon,
                    position: 'absolute',
                    bottom: '0px', // Adjust as needed to overlap with text box
                    left: '50%',
                    transform: 'translateX(-50%) rotate(0deg)', // Removed the flip, use standard quote
                    backgroundColor: 'white', // Background to make it float above
                    borderRadius: '50%',
                    padding: '5px',
                    lineHeight: '0',
                }}>❝</span> 
            </div>
            
            <div style={styles.testimonialTextContainer}>
                 <div style={{ display: 'flex', alignItems: 'flex-start', width: '100%' }}>
                    {/* The green divider line */}
                    <div style={styles.quoteDivider}></div>
                    <p style={styles.testimonialQuote}>{quote}</p>
                 </div>
                 {/* This quote mark is at the bottom right */}
                 <span style={{ ...styles.quoteMarkBottom, alignSelf: 'flex-end' }}>❞</span> 
            </div>
            <div style={styles.customerName}>{customerName}</div>
        </div>
    );

    return (
        <div style={styles.testimonialsSection}>
            <h2 style={styles.mainHeading}>Our satisfied customer says</h2>
            <p style={styles.introText}>
                Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, 
                there live the blind texts. Separated they live in
            </p>

            <div style={styles.testimonialGrid}>
                {testimonialsData.map((testimonial) => (
                    <TestimonialCard 
                        key={testimonial.id}
                        customerName={testimonial.customerName}
                        customerImage={testimonial.customerImage}
                        quote={testimonial.quote}
                    />
                ))}
            </div>
        </div>
    );
};

export default Customer;