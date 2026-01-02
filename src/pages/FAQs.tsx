
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import WhatsappChat from '../components/common/WhatsappChat';
import AOS from 'aos';
import 'aos/dist/aos.css';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQs = () => {
  useEffect(() => {
    // Initialize AOS for animations
    AOS.init({
      duration: 1000,
      once: true,
    });
    
    // Scroll to top on page load
    window.scrollTo(0, 0);
  }, []);
  
  const faqItems = [
    {
      question: "What makes Chiranjeeva baby care products different from others?",
      answer: "Chiranjeeva baby care products are formulated using traditional Ayurvedic principles combined with modern scientific research. We use only natural ingredients that are gentle and safe for babies, avoiding harsh chemicals, parabens, and artificial fragrances that can irritate sensitive skin."
    },
    {
      question: "Are Chiranjeeva products safe for newborns?",
      answer: "Yes, our products are specially formulated to be safe for newborns. We use hypoallergenic ingredients that are gentle on a baby's delicate skin. However, we always recommend doing a patch test before regular use, especially for newborns or babies with very sensitive skin."
    },
    {
      question: "How do I choose the right baby massage oil?",
      answer: "When choosing a baby massage oil, look for products with natural ingredients like sesame oil or coconut oil as a base. Our Chiranjeeva Baby Massage Oil is enriched with traditional herbs that help improve circulation, promote healthy skin, and create a calming effect for your baby."
    },
    {
      question: "How often should I use baby powder on my child?",
      answer: "Baby powder can be used after baths and diaper changes to keep your baby's skin dry. However, use sparingly and avoid applying directly near your baby's face to prevent inhalation. Our talcum-free baby powder is made from natural clay minerals that absorb moisture without the risks associated with talc."
    },
    {
      question: "What are the benefits of using Ayurvedic baby care products?",
      answer: "Ayurvedic baby care products offer multiple benefits including nourishing the skin naturally, strengthening immunity, preventing common skin issues, promoting better sleep, and supporting overall development through natural ingredients that work in harmony with your baby's body."
    },
    {
      question: "How should I store Chiranjeeva baby care products?",
      answer: "Store our products in a cool, dry place away from direct sunlight. Most of our products do not require refrigeration. Always close the lids tightly after use to maintain potency and prevent contamination."
    },
    {
      question: "Do you offer products for babies with eczema or sensitive skin?",
      answer: "Yes, we have specially formulated products for babies with sensitive skin conditions. Our Gentle Care Range is designed specifically for babies prone to eczema, rashes, or allergic reactions. These products are extra mild and contain soothing ingredients like aloe vera, calendula, and neem."
    },
    {
      question: "How do I place an order and what are the shipping options?",
      answer: "Orders can be placed through our website, by phone, or via email. We offer standard delivery (3-5 business days) and express delivery (1-2 business days) options. Shipping is free for orders above ₹500. For international shipping, please contact our customer service."
    },
    {
      question: "What is your return policy?",
      answer: "We accept returns within 14 days of delivery if the product is unused, in its original packaging, and in saleable condition. However, for hygiene reasons, certain products like oils and creams cannot be returned once opened."
    },
    {
      question: "Do you test your products on animals?",
      answer: "No, Chiranjeeva Wellness is proud to be a cruelty-free company. We do not test our products on animals, nor do we use ingredients that have been tested on animals. We believe in ethical and sustainable business practices."
    }
  ];

  return (
    <>
      <Navbar />
      
      {/* Hero Banner */}
      <div className="relative h-64 bg-cover bg-center" style={{ backgroundImage: "url('/lovable-uploads/4ec889b0-de55-4f14-b5ea-00a2ca0cfbc9.png')" }}>
        <div className="absolute inset-0 bg-chiranjeeva-green/70"></div>
        <div className="relative h-full flex items-center justify-center z-10">
          <h1 className="text-4xl md:text-5xl text-white font-playfair" data-aos="fade-up">Frequently Asked Questions</h1>
        </div>
      </div>
      
      {/* FAQs Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto" data-aos="fade-up" data-aos-delay="100">
            <p className="text-center text-lg text-gray-700 mb-12">
              Find answers to the most common questions about our baby care products and services. If you can't find what you're looking for, please contact our customer support team.
            </p>
            
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-medium text-gray-900">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-700">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            
            <div className="mt-12 text-center">
              <h3 className="text-xl font-medium mb-4">Still have questions?</h3>
              <p className="text-gray-700 mb-6">
                Our customer care team is here to help you with any other questions you may have about our products or services.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/contact" className="btn-primary">
                  Contact Us
                </Link>
                <a href="mailto:support@chiranjeevawellness.com" className="btn-secondary">
                  Email Support
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
      <WhatsappChat />
    </>
  );
};

export default FAQs;
