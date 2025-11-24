import React from 'react'
import NavBar from './NavBar'


const About = () => {
  return (
    <>
    <NavBar/>
    <section style={{ padding: '40px', backgroundColor: '#f5f5f5' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: '32px', marginBottom: '20px' }}>About Us</h2>
        <p style={{ fontSize: '18px', color: '#555' }}>
          Welcome to <strong>Quirex</strong>, your trusted partner in real estate.
          We help you <strong>buy, sell, and rent</strong> properties with ease and confidence.
        </p>
        <p style={{ fontSize: '18px', color: '#555', marginTop: '15px' }}>
          Whether you're looking for your dream home, a smart investment, or a place to rent, we’ve got you covered. 
          Our platform connects you with thousands of verified listings and genuine buyers across cities.
        </p>

        <h3 style={{ fontSize: '24px', marginTop: '30px' }}>Why Choose Us?</h3>
        <ul style={{ listStyle: 'none', padding: 0, fontSize: '17px', color: '#444' }}>
          <li>✅ Easy & quick property listings</li>
          <li>✅ Verified and updated properties</li>
          <li>✅ Location-based search</li>
          <li>✅ Trusted by hundreds of happy clients</li>
          <li>✅ 24/7 customer support</li>
        </ul>

        <p style={{ fontSize: '18px', color: '#333', marginTop: '25px' }}>
          We believe finding a home should be <strong>simple, safe, and stress-free</strong>. 
          Let us help you take the next step in your property journey.
        </p>

        <p style={{ fontWeight: 'bold', marginTop: '20px' }}>
          Your perfect home is just a click away. Start your journey with us today!
        </p>
      </div>
    </section>
    </>
  );
 
};

export default About;
