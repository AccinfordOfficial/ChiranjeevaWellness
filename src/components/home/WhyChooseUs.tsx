
import React, { useEffect } from 'react';
import { CheckCircle, Leaf, Heart, ShieldCheck, Award, Clock } from 'lucide-react';

const WhyChooseUs = () => {
  useEffect(() => {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });
    
    animatedElements.forEach((el) => {
      observer.observe(el);
    });
    
    return () => {
      animatedElements.forEach((el) => {
        observer.unobserve(el);
      });
    };
  }, []);
  
  const features = [
    {
      icon: <Leaf className="h-10 w-10 text-chiranjeeva-green" />,
      title: 'All-Natural Ingredients',
      description: 'We use only the finest natural ingredients, carefully selected for their purity and effectiveness.'
    },
    {
      icon: <ShieldCheck className="h-10 w-10 text-chiranjeeva-green" />,
      title: 'Dermatologically Tested',
      description: 'All our products are thoroughly tested to ensure they are safe and gentle for sensitive skin.'
    },
    {
      icon: <Award className="h-10 w-10 text-chiranjeeva-green" />,
      title: 'Quality Certified',
      description: 'Our formulations meet the highest standards of quality and safety, with certifications to prove it.'
    },
    {
      icon: <Heart className="h-10 w-10 text-chiranjeeva-green" />,
      title: 'Made with Love',
      description: 'Each product is crafted with care and attention to detail, ensuring the best for you and your baby.'
    },
    {
      icon: <CheckCircle className="h-10 w-10 text-chiranjeeva-green" />,
      title: 'Trusted by Experts',
      description: 'Our products are recommended by pediatricians, gynecologists, and wellness experts.'
    },
    {
      icon: <Clock className="h-10 w-10 text-chiranjeeva-green" />,
      title: 'Time-Tested Formulas',
      description: 'We draw from centuries of Ayurvedic wisdom, combining tradition with modern science.'
    }
  ];
  
  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title mx-auto">Why Choose Us</h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            At Chiranjeeva Wellness, we stand apart through our commitment to quality, 
            tradition, and the well-being of mothers and babies.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-chiranjeeva-cream p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 animate-on-scroll"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-playfair text-chiranjeeva-green-dark mb-2">{feature.title}</h3>
              <p className="text-gray-700">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
