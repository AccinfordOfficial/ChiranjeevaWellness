
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  
  
  const slides = [
    {
      id: 1,
      image: '../../../public/lovable-uploads/Banners/banner1.png',
      title: 'Holistic Wellness Solutions',
      subtitle: 'For Mothers and Babies',
      description: 'Traditional care practices with modern medical knowledge',
    },
    {
      id: 2,
      image: '../../../public/lovable-uploads/Banners/banner2.png',
      title: 'Natural Baby Care',
      subtitle: 'Safe & Gentle Products',
      description: 'Specially formulated for your baby\'s delicate skin',
    },
    {
      id: 3,
      image: '../../../public/lovable-uploads/Banners/banner5.jpg',
      title: 'Pregnancy Wellness',
      subtitle: 'Complete Care Through Every Trimester',
      description: 'Supporting mothers on their beautiful journey',
    },
    {
      id: 4,
      image: '../../../public/lovable-uploads/Banners/banner4.png',
      title: 'Post-Birth Support',
      subtitle: 'Recovery & Rejuvenation',
      description: 'Specialized care for new mothers',
    },
    {
      id: 5,
      image: '../../../public/lovable-uploads/Banners/banner3.jpg',
      title: 'Ayurvedic Foundations',
      subtitle: 'Ancient Wisdom for Modern Health',
      description: 'Time-tested formulations passed down through generations',
    }
  ];
  
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };
  
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };
  
  // Auto slide change
  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="relative h-[500px] md:h-[600px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            currentSlide === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="absolute inset-0 bg-black/40 z-10"></div>
          <img 
            src={slide.image} 
            alt={slide.title} 
            className="absolute inset-0 w-full h-full object-cover" 
          />
          <div className="relative z-20 h-full flex items-center">
            <div className="container-custom">
              <div className="max-w-2xl text-white">
                <p className="text-chiranjeeva-gold font-medium mb-2 font-bubblegum">{slide.subtitle}</p>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bubblegum mb-4">{slide.title}</h2>
                <p className="text-lg md:text-xl opacity-90 mb-8 font-poppins">{slide.description}</p>
                <div className="flex space-x-4">
                  <a href="#about" className="btn-primary">
                    Learn More
                  </a>
                  <a href="/contact" className="btn-secondary">
                    Contact Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
      
      {/* Navigation arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 p-2 rounded-full text-white backdrop-blur-sm transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 p-2 rounded-full text-white backdrop-blur-sm transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>
      
      {/* Indicators */}
      <div className="absolute bottom-6 left-0 right-0 z-30 flex justify-center space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${
              currentSlide === index ? 'w-8 bg-chiranjeeva-gold' : 'w-2 bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;
