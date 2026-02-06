import React from 'react'
import './All.css'

const Footer = () => {
  return (

        <footer style={styles.footer}>
      <p>© 2026 Vijayalaxmi coffee Shop</p>


      <div className="main-parent">
        <div>
            <h3>Products</h3>
            <p>Classic burger</p>
            <p>cheese burger</p>
            <p>Chicken burger</p>
            <p>Fish burger</p>
        </div>

        <div>
            <h3>Company Info</h3>
            <p>About us</p>
            <p>Contact us</p>
            <p>Support</p>
        </div>

        <div>
            <h3>Available in:</h3>
            <p>Delhi</p>
            <p>Bengaluru</p>
            <p>Mumbai</p>
        </div>
      </div>
    </footer>

  );
};


const styles = {
  footer: {
    background: "#333",
    color: "#fff",
    textAlign: "center",
    padding: "10px",
  },

  
};

   
export default Footer
