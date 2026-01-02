
import React from 'react';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-chiranjeeva-cream">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left column - Image */}
          <div className="animate-fade-in">
            <img 
              src="../../../public/lovable-uploads/Banners/aboutus.jpg" 
              alt="Mother and baby wellness" 
              className="rounded-lg shadow-lg w-full h-[800px] object-cover" 
            />
          </div>
          
          {/* Right column - Content */}
          <div className="animate-fade-in">
            <h2 className="section-title">About Chiranjeeva Wellness</h2>
            <p className="text-gray-700 mb-6">
            At Chiranjeeva Wellness, we are passionate about nurturing the health and happiness of both mothers and their little ones. Our philosophy is rooted in the belief that true wellness comes from a balance of tradition and innovation. We blend the time-honored wisdom of Ayurvedic healing with the precision of modern medical practices to create a holistic care experience like no other.
            </p>
            
            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <h3 className="text-xl font-playfair text-chiranjeeva-green-dark mb-2">Our Mission</h3>
              <p className="text-gray-700">
              From prenatal care to postnatal recovery, we offer a wide range of personalized services designed to support every stage of motherhood. Our team of experienced practitioners provides therapies that promote physical strength, emotional balance, and spiritual harmony, ensuring that both mother and baby thrive.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-playfair text-chiranjeeva-green-dark mb-2">Our Vision</h3>
              <p className="text-gray-700">
              We emphasize natural healing methods, using herbal treatments, therapeutic massages, nutritional guidance, and mindfulness practices tailored to each individual's needs. Alongside these, we integrate safe, evidence-based medical support to address specific health concerns with compassion and expertise.
              </p>
            </div>
            
            <div className="mt-8">
              <a href="/about" className="btn-primary">Learn More About Us</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
