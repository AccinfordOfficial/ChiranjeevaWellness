
import React, { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/home/Hero';
import AboutSection from '../components/home/AboutSection';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Products from '../components/home/Products';
import NewLaunch from '../components/home/NewLaunch';
import Testimonials from '../components/home/Testimonials';
import ContactForm from '../components/home/ContactForm';
import VideoSection from '../components/home/VideoSection';
import WhatsappChat from '../components/common/WhatsappChat';
import BabyProductsCarousel from '../components/home/BabyProductsCarousel';
import BlogSection from '../components/home/BlogSection';
import { initEmailJS } from '@/utils/emailService';

const Index = () => {
  useEffect(() => {
    // Initialize EmailJS when the application starts
    initEmailJS();
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <BabyProductsCarousel />
      <AboutSection />
      <WhyChooseUs />
      <Products />
      <NewLaunch />
      <VideoSection />
      <Testimonials />
      <BlogSection />
      <ContactForm />
      <Footer />
      <WhatsappChat />
    </>
  );
};

export default Index;
