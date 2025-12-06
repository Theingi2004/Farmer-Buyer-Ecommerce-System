import React from 'react';

// --- Import your logo image ---
import agricurLogo from '../assets/images/logo.png'; // Make sure this path is correct

const Footer = () => {

    const primaryGreen = '#1b7a2b';     // Deep, rich green (Background)
    const secondaryLight = '#dff2d8';   // Very light mint green (Accent/Logo color)

    // --- Link Data for Footer Columns ---
    const footerLinks = [
        { 
            title: "MENU", 
            links: ["Home", "Categories", "Shops", "Tips", "Contacts", "Help"] 
        },
        { 
            title: "ABOUT", 
            links: ["Our Company", "Our People", "FAQ's"] 
        },
        { 
            title: "LEGAL", 
            links: ["Terms & Conditions", "Privacy Policy"] 
        },
    ];

    // --- Component Styling ---
    const styles = {
        footerContainer: {
            backgroundColor: primaryGreen, // Deep Green background
            color: 'white',
            // --- DECREASED PADDING FOR SHORTER HEIGHT ---
            padding: '30px 40px', 
            fontFamily: 'Arial, sans-serif',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            alignItems: 'flex-start', // Align items to the top to save space
        },
        logoSection: {
            flexBasis: '20%', 
            minWidth: '180px', // Slightly smaller min-width for logo section
            marginBottom: '20px', // Reduced margin
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
        },
        logoImage: {
            width: '40px', // Size of your imported logo image
            height: '40px',
            objectFit: 'contain',
        },
        logoText: {
            fontSize: '1.6em', // Slightly smaller font size
            fontWeight: 'bold',
            margin: '0', // Removed default margin
            color: secondaryLight, // Changed text color for better contrast with the logo image
        },
        columnContainer: {
            display: 'flex',
            gap: '40px', // Reduced gap between columns
            flexBasis: '45%', // Adjusted basis
            minWidth: '350px', // Reduced min-width
            justifyContent: 'flex-start',
            marginBottom: '20px', // Added margin for wrapping
        },
        linkColumn: {
            minWidth: '100px', // Reduced min-width for individual columns
        },
        columnTitle: {
            fontSize: '0.9em', // Slightly smaller title font
            fontWeight: 'bold',
            marginBottom: '15px', // Reduced margin
            letterSpacing: '1px',
            textTransform: 'uppercase',
            color: secondaryLight, 
        },
        link: {
            display: 'block',
            color: 'white',
            textDecoration: 'none',
            marginBottom: '8px', // Reduced margin
            fontSize: '0.9em', // Slightly smaller link font
            transition: 'color 0.2s',
            '&:hover': {
                color: secondaryLight, 
            }
        },
        contactSection: {
            flexBasis: '25%', 
            minWidth: '220px', // Reduced min-width
            marginBottom: '20px', // Added margin for wrapping
        },
        contactItem: {
            display: 'flex',
            alignItems: 'center',
            marginBottom: '8px', // Reduced margin
            fontSize: '0.9em', // Slightly smaller contact text font
        },
        contactIcon: {
            marginRight: '8px', // Reduced margin
            fontSize: '1.1em', // Slightly smaller icon font
            color: secondaryLight, 
        }
    };

    // --- Helper Component for a Link Column ---
    const LinkColumn = ({ title, links }) => (
        <div style={styles.linkColumn}>
            <h4 style={styles.columnTitle}>{title}</h4>
            {links.map((link, index) => (
                <a key={index} href={`#${link.toLowerCase().replace(/\s/g, '-')}`} style={styles.link}>
                    {link}
                </a>
            ))}
        </div>
    );

    return (
        <footer style={styles.footerContainer}>
            
            {/* 1. Logo/Brand Section */}
            <div style={styles.logoSection}>
                <img src={agricurLogo} alt="Agricur Logo" style={styles.logoImage} />
                <h3 style={styles.logoText}>Agricur</h3>
            </div>

            {/* 2. Link Columns (Menu, About, Legal) */}
            <div style={styles.columnContainer}>
                {footerLinks.map((col, index) => (
                    <LinkColumn 
                        key={index} 
                        title={col.title} 
                        links={col.links} 
                    />
                ))}
            </div>

            {/* 3. Contact Us Section */}
            <div style={styles.contactSection}>
                <h4 style={styles.columnTitle}>CONTACT US</h4>
                
                <div style={styles.contactItem}>
                    <span style={styles.contactIcon}>📞</span> 
                    <span>(+94) 123 456 789</span>
                </div>
                
                <div style={styles.contactItem}>
                    <span style={styles.contactIcon}>📧</span> 
                    <span>agricur@gmail.com</span>
                </div>
            </div>

        </footer>
    );
};

export default Footer;