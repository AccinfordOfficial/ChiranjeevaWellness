
import React, { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import WhatsappChat from '../components/common/WhatsappChat';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Privacy = () => {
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
      <div className="relative h-64 bg-cover bg-center" style={{ backgroundImage: "url('/lovable-uploads/10057129-c777-49cd-94b8-6a293bc519ee.png')" }}>
        <div className="absolute inset-0 bg-chiranjeeva-green/70"></div>
        <div className="relative h-full flex items-center justify-center z-10">
          <h1 className="text-4xl md:text-5xl text-white font-playfair" data-aos="fade-up">Privacy Policy</h1>
        </div>
      </div>
      
      {/* Content Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto prose prose-lg" data-aos="fade-up" data-aos-delay="100">
            <h2>Privacy Policy for Chiranjeeva Wellness</h2>
            <p>Last Updated: April 7, 2025</p>
            
            <p>At Chiranjeeva Wellness, we are committed to protecting your privacy and the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.</p>
            
            <h3>1. Information We Collect</h3>
            <p>We may collect the following types of information:</p>
            <ul>
              <li><strong>Personal Information:</strong> Name, email address, phone number, shipping address, billing information, and other details you provide when creating an account, placing an order, or communicating with us.</li>
              <li><strong>Usage Information:</strong> Information about how you use our website, including browsing behavior, product preferences, and interaction with our content.</li>
              <li><strong>Device Information:</strong> Information about the device you use to access our website, such as IP address, browser type, and operating system.</li>
            </ul>
            
            <h3>2. How We Use Your Information</h3>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Process and fulfill your orders</li>
              <li>Provide customer support and respond to inquiries</li>
              <li>Send order confirmations and updates</li>
              <li>Send promotional emails and newsletters (if you have opted in)</li>
              <li>Improve our website, products, and services</li>
              <li>Analyze usage patterns and trends</li>
              <li>Prevent fraud and enhance security</li>
              <li>Comply with legal obligations</li>
            </ul>
            
            <h3>3. Information Sharing</h3>
            <p>We may share your information with:</p>
            <ul>
              <li>Service providers who assist us in operating our website and conducting our business (e.g., payment processors, shipping companies)</li>
              <li>Legal authorities when required by law or to protect our rights</li>
              <li>Business partners, with your consent, for marketing purposes</li>
            </ul>
            <p>We do not sell or rent your personal information to third parties for their marketing purposes without your explicit consent.</p>
            
            <h3>4. Cookies and Tracking Technologies</h3>
            <p>We use cookies and similar tracking technologies to collect information about your browsing activities over time. You can control cookies through your browser settings and other tools.</p>
            
            <h3>5. Data Security</h3>
            <p>We implement appropriate security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, no internet transmission is completely secure, and we cannot guarantee the security of information transmitted to our website.</p>
            
            <h3>6. Your Rights</h3>
            <p>Depending on your location, you may have rights regarding your personal information, including:</p>
            <ul>
              <li>Access to your personal information</li>
              <li>Correction of inaccurate information</li>
              <li>Deletion of your information</li>
              <li>Restriction of processing</li>
              <li>Data portability</li>
              <li>Objection to processing</li>
            </ul>
            <p>To exercise these rights, please contact us using the information provided below.</p>
            
            <h3>7. Children's Privacy</h3>
            <p>Our website is not intended for children under the age of 13. We do not knowingly collect information from children under 13.</p>
            
            <h3>8. Changes to This Privacy Policy</h3>
            <p>We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will post the updated Privacy Policy on our website with a revised "Last Updated" date.</p>
            
            <h3>9. Contact Us</h3>
            <p>If you have any questions about this Privacy Policy or our privacy practices, please contact us at:</p>
            <p>
              Email: support@chiranjeevawellness.com<br />
              Phone: +91 98852 11590<br />
              Address: 123 Wellness Street, Jayanagar, Bangalore - 560041, Karnataka, India
            </p>
          </div>
        </div>
      </section>
      
      <Footer />
      <WhatsappChat />
    </>
  );
};

export default Privacy;
