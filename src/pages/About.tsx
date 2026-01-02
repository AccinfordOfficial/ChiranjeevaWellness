
import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const About = () => {
  const companyTimeline = [
    {
      year: '2010',
      title: 'Foundation',
      description: 'Chiranjeeva Wellness was founded by Dr. Meera Sharma with a vision to blend ancient Ayurvedic practices with modern medical knowledge.'
    },
    {
      year: '2013',
      title: 'First Product Line',
      description: 'Launched our first line of baby care products, focusing on natural ingredients and traditional formulations.'
    },
    {
      year: '2015',
      title: 'Expansion',
      description: 'Expanded our product range to include maternal care solutions and wellness products for women.'
    },
    {
      year: '2018',
      title: 'Research Center',
      description: 'Established our dedicated research center for developing new Ayurvedic formulations and testing product efficacy.'
    },
    {
      year: '2021',
      title: 'National Recognition',
      description: 'Received national award for innovation in natural baby care products and contribution to maternal health.'
    },
    {
      year: '2023',
      title: 'Global Presence',
      description: 'Expanded operations internationally, bringing holistic wellness solutions to mothers and babies worldwide.'
    }
  ];

  const featuredProducts = [
    {
      id: 1,
      name: 'Baby Massage Oil',
      image: 'https://images.unsplash.com/photo-1607614266800-85dba1b4932a?q=80&w=500&auto=format&fit=crop',
      category: 'Baby Care'
    },
    {
      id: 2,
      name: 'Pregnancy Care Kit',
      image: 'https://images.unsplash.com/photo-1628157588553-dd0b7f3f88ae?q=80&w=500&auto=format&fit=crop',
      category: 'Women Care'
    },
    {
      id: 3,
      name: 'Postnatal Recovery Kit',
      image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?q=80&w=500&auto=format&fit=crop',
      category: 'Women Care'
    },
    {
      id: 4,
      name: 'Baby Talcum Powder',
      image: 'https://images.unsplash.com/photo-1549298222-1c31e8915347?q=80&w=500&auto=format&fit=crop',
      category: 'Baby Care'
    },
    {
      id: 5,
      name: 'Prenatal Supplements',
      image: 'https://images.unsplash.com/photo-1550831106-2747f0d6a81c?q=80&w=500&auto=format&fit=crop',
      category: 'Pharmaceuticals'
    }
  ];
  
  const teamMembers = [
    {
      name: 'Dr. Meera Sharma',
      role: 'Founder & Chief Ayurvedic Practitioner',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=500&auto=format&fit=crop',
      description: 'With over 25 years of experience in Ayurvedic medicine, Dr. Sharma combines traditional knowledge with modern research.'
    },
    {
      name: 'Dr. Arjun Patel',
      role: 'Research Director',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=500&auto=format&fit=crop',
      description: 'Dr. Patel leads our research initiatives, focusing on developing innovative formulations based on Ayurvedic principles.'
    },
    {
      name: 'Priya Verma',
      role: 'Head of Product Development',
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=500&auto=format&fit=crop',
      description: 'With a background in cosmetic chemistry and traditional medicine, Priya ensures our products meet the highest standards.'
    },
    {
      name: 'Rajesh Kumar',
      role: 'Operations Director',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=500&auto=format&fit=crop',
      description: 'Rajesh oversees all aspects of production, ensuring sustainable practices and ethical sourcing of ingredients.'
    }
  ];
  
  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-chiranjeeva-green-dark py-20 text-white">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-playfair mb-4">About Chiranjeeva Wellness</h1>
          <p className="max-w-2xl mx-auto text-lg text-white/80">
            Learn about our journey, mission, and commitment to maternal and infant care.
          </p>
        </div>
      </div>
      
      {/* About Us Content */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
            <div className="transition-all duration-500 hover:scale-105">
              <img 
                src="https://images.unsplash.com/photo-1609220136736-443140cffec6?q=80&w=700&auto=format&fit=crop" 
                alt="Our story" 
                className="rounded-lg shadow-lg w-full h-[400px] object-cover" 
              />
            </div>
            <div>
              <h2 className="section-title">Our Story</h2>
              <p className="text-gray-700 mb-4">
                Chiranjeeva Wellness was founded in 2010 by Dr. Meera Sharma, a dedicated 
                Ayurvedic practitioner with a passion for maternal and infant care. Drawing 
                from her own experiences as a mother and her extensive knowledge of traditional 
                healing practices, Dr. Sharma set out to create a range of products that would 
                honor ancient wisdom while meeting modern standards of safety and efficacy.
              </p>
              <p className="text-gray-700">
                What began as a small operation has grown into a trusted name in wellness, 
                with a comprehensive range of products and services designed to support women 
                and children through every stage of their journey. Today, Chiranjeeva Wellness 
                continues to expand its reach while staying true to its core values of quality, 
                authenticity, and care.
              </p>
            </div>
          </div>
          
          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-chiranjeeva-cream p-6 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
              <h3 className="text-2xl font-playfair text-chiranjeeva-green-dark mb-4">Our Mission</h3>
              <p className="text-gray-700">
                To promote maternal and infant health through natural, sustainable products 
                and services that honor traditional wisdom while embracing scientific advancements, 
                ensuring the best possible care for every mother and child. We are committed to 
                creating a world where holistic wellness is accessible to all, where traditional 
                practices are preserved and celebrated, and where every family has the knowledge 
                and resources they need to thrive.
              </p>
            </div>
            
            <div className="bg-chiranjeeva-cream p-6 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
              <h3 className="text-2xl font-playfair text-chiranjeeva-green-dark mb-4">Our Vision</h3>
              <p className="text-gray-700">
                To become the leading provider of holistic maternal and infant care in India, 
                creating a world where every mother and baby has access to safe, natural, and 
                effective wellness solutions. We envision a future where traditional wisdom and 
                modern science work in harmony, where preventive health is prioritized, and where 
                the sacred connection between mother and child is supported and nurtured through 
                every stage of life.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Company History Timeline */}
      <section className="py-16 bg-gradient-to-b from-white to-chiranjeeva-cream">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">Our Journey</h2>
            <p className="text-gray-700 max-w-2xl mx-auto mb-8">
              Explore the key milestones in our path from a small startup to a leading provider of maternal and infant care solutions.
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline center line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-chiranjeeva-green-light"></div>
            
            <div className="relative">
              {companyTimeline.map((event, index) => (
                <div 
                  key={event.year}
                  className={`flex items-center mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  {/* Content box */}
                  <div className={`w-5/12 transition-all duration-300 hover:translate-y-[-5px]`}>
                    <div className="bg-white p-6 rounded-lg shadow-md">
                      <span className="text-chiranjeeva-green font-medium text-sm">{event.year}</span>
                      <h3 className="text-xl font-playfair text-chiranjeeva-green-dark mb-2">{event.title}</h3>
                      <p className="text-gray-700">{event.description}</p>
                    </div>
                  </div>
                  
                  {/* Center point */}
                  <div className="w-2/12 flex justify-center">
                    <div className="w-6 h-6 rounded-full bg-chiranjeeva-gold border-4 border-white shadow-md"></div>
                  </div>
                  
                  {/* Empty space for alternating layout */}
                  <div className="w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Products Carousel */}
      <section className="py-16 bg-chiranjeeva-cream">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">Featured Products</h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Discover our most popular products designed with care for mothers and babies.
            </p>
          </div>
          
          <Carousel className="w-full">
            <CarouselContent>
              {featuredProducts.map((product) => (
                <CarouselItem key={product.id} className="md:basis-1/3">
                  <div className="p-2 h-full">
                    <div className="bg-white rounded-lg overflow-hidden shadow-md h-full transition-all duration-300 hover:shadow-xl">
                      <div className="h-48 overflow-hidden">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" 
                        />
                      </div>
                      <div className="p-4">
                        <span className="text-xs font-medium text-chiranjeeva-green bg-chiranjeeva-green/10 px-2 py-1 rounded-full">
                          {product.category}
                        </span>
                        <h3 className="text-lg font-medium mt-2">{product.name}</h3>
                        <a 
                          href={`/products#${product.category.toLowerCase().replace(' ', '-')}`} 
                          className="mt-3 inline-block text-sm text-chiranjeeva-green font-medium hover:underline"
                        >
                          Learn more
                        </a>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center mt-6 space-x-4">
              <CarouselPrevious className="static translate-y-0 bg-chiranjeeva-green text-white border-none hover:bg-chiranjeeva-green-dark" />
              <CarouselNext className="static translate-y-0 bg-chiranjeeva-green text-white border-none hover:bg-chiranjeeva-green-dark" />
            </div>
          </Carousel>
        </div>
      </section>
      
      {/* Our Team */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">Our Team</h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Meet the dedicated professionals behind Chiranjeeva Wellness who bring passion 
              and expertise to every aspect of our work.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <div key={member.name} className="bg-white rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl hover:translate-y-[-5px]">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-medium text-chiranjeeva-green-dark">{member.name}</h3>
                  <p className="text-sm text-chiranjeeva-green font-medium mb-2">{member.role}</p>
                  <p className="text-gray-700 text-sm">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Services Section */}
      <section className="py-16 bg-chiranjeeva-cream">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">Our Services</h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              We offer a range of services designed to support women and children through every 
              stage of their wellness journey.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Pregnant Women Care */}
            <div className="bg-white p-6 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
              <img 
                src="https://images.unsplash.com/photo-1622560480654-d96214fdc887?q=80&w=500&auto=format&fit=crop" 
                alt="Pregnant Women Care" 
                className="w-full h-48 object-cover rounded-md mb-4" 
              />
              <h3 className="text-xl font-playfair text-chiranjeeva-green-dark mb-2">For Pregnant Women</h3>
              <ul className="text-gray-700 space-y-2 list-disc pl-5">
                <li>Prenatal nutrition consultation</li>
                <li>Gentle prenatal yoga classes</li>
                <li>Natural remedies for common pregnancy discomforts</li>
                <li>Birth preparation guidance</li>
                <li>Emotional wellness support</li>
              </ul>
            </div>
            
            {/* Post-birth Care */}
            <div className="bg-white p-6 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
              <img 
                src="https://images.unsplash.com/photo-1595840012960-7051eb9c0396?q=80&w=500&auto=format&fit=crop" 
                alt="Post-birth Care" 
                className="w-full h-48 object-cover rounded-md mb-4" 
              />
              <h3 className="text-xl font-playfair text-chiranjeeva-green-dark mb-2">Post-birth Care</h3>
              <ul className="text-gray-700 space-y-2 list-disc pl-5">
                <li>Postpartum recovery guidance</li>
                <li>Lactation support and consultation</li>
                <li>Traditional postnatal massage</li>
                <li>Nutritional support for nursing mothers</li>
                <li>Baby care essentials and education</li>
              </ul>
            </div>
            
            {/* Medications */}
            <div className="bg-white p-6 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
              <img 
                src="https://images.unsplash.com/photo-1550831106-2747f0d6a81c?q=80&w=500&auto=format&fit=crop" 
                alt="Medications" 
                className="w-full h-48 object-cover rounded-md mb-4" 
              />
              <h3 className="text-xl font-playfair text-chiranjeeva-green-dark mb-2">Medications</h3>
              <ul className="text-gray-700 space-y-2 list-disc pl-5">
                <li>Ayurvedic formulations for women's health</li>
                <li>Natural supplements for pregnancy</li>
                <li>Gentle remedies for infants and children</li>
                <li>Personalized herbal recommendations</li>
                <li>Integration with conventional medical care</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default About;
