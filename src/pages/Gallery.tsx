
import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ImageGallery from '../components/gallery/ImageGallery';
import WhatsappChat from '../components/common/WhatsappChat';

const Gallery = () => {
  return (
    <>
      <Navbar />
      
      <section className="bg-chiranjeeva-green-dark text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-3xl md:text-4xl font-playfair mb-4">Our Gallery</h1>
          <div className="w-24 h-1 bg-chiranjeeva-gold mx-auto"></div>
        </div>
      </section>
      
      <ImageGallery />
      
      <Footer />
      <WhatsappChat />
    </>
  );
};

export default Gallery;
