
import React, { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import WhatsappChat from '../components/common/WhatsappChat';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Terms = () => {
  useEffect(() => {
    // Initialize AOS for animations
    AOS.init({
      duration: 1000,
      once: true,
    });
    
    // Scroll to top on page load
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Navbar />
      
      {/* Hero Banner */}
      <div className="relative h-64 bg-cover bg-center" style={{ backgroundImage: "url('/lovable-uploads/4ec889b0-de55-4f14-b5ea-00a2ca0cfbc9.png')" }}>
        <div className="absolute inset-0 bg-chiranjeeva-green/70"></div>
        <div className="relative h-full flex items-center justify-center z-10">
          <h1 className="text-4xl md:text-5xl text-white font-playfair" data-aos="fade-up">Terms & Conditions</h1>
        </div>
      </div>
      
      {/* Content Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto prose prose-lg" data-aos="fade-up" data-aos-delay="100">
            <h2>Terms and Conditions for Chiranjeeva Wellness</h2>
            <p>Last Updated: April 7, 2025</p>
            
            <p>Welcome to Chiranjeeva Wellness. By accessing and using our website and services, you agree to comply with and be bound by the following terms and conditions. Please read these terms carefully before using our services.</p>
            
            <h3>1. Acceptance of Terms</h3>
            <p>By accessing or using our website, purchasing our products, or engaging with our services, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our website or services.</p>
            
            <h3>2. Products and Services</h3>
            <p>Chiranjeeva Wellness offers various baby care and maternal wellness products. All products are described as accurately as possible on our website. However, we do not warrant that product descriptions or other content on the site are accurate, complete, reliable, current, or error-free.</p>
            
            <h3>3. Orders and Payments</h3>
            <ul>
              <li>All orders are subject to acceptance and availability.</li>
              <li>Prices for products are subject to change without notice.</li>
              <li>Payment must be made at the time of purchase through our secure payment gateway.</li>
              <li>We accept various payment methods as displayed on our checkout page.</li>
            </ul>
            
            <h3>4. Delivery and Shipping</h3>
            <p>We strive to deliver products within the estimated delivery timeframes. However, delays may occur due to unforeseen circumstances. Chiranjeeva Wellness is not responsible for delays caused by shipping carriers or events beyond our reasonable control.</p>
            
            <h3>5. Returns and Refunds</h3>
            <p>Our return and refund policy allows returns within 14 days of delivery if the product is unused, in its original packaging, and in saleable condition. Certain items, including but not limited to personal care products that have been opened, cannot be returned for hygiene reasons.</p>
            
            <h3>6. Intellectual Property</h3>
            <p>All content on our website, including but not limited to text, graphics, logos, images, and software, is the property of Chiranjeeva Wellness and is protected by copyright and other intellectual property laws.</p>
            
            <h3>7. Privacy Policy</h3>
            <p>Your privacy is important to us. Please review our Privacy Policy to understand how we collect, use, and protect your personal information.</p>
            
            <h3>8. Limitation of Liability</h3>
            <p>Chiranjeeva Wellness shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use our services or products.</p>
            
            <h3>9. Governing Law</h3>
            <p>These Terms and Conditions shall be governed by and construed in accordance with the laws of India. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts in Bangalore, Karnataka.</p>
            
            <h3>10. Changes to Terms</h3>
            <p>We reserve the right to update or modify these Terms and Conditions at any time without prior notice. Your continued use of our website and services following any changes constitutes your acceptance of the new terms.</p>
            
            <h3>11. Contact Us</h3>
            <p>If you have any questions about our Terms and Conditions, please contact us at support@chiranjeevawellness.com or call us at +91 98852 11590.</p>
          </div>
        </div>
      </section>
      
      <Footer />
      <WhatsappChat />
    </>
  );
};

export default Terms;
