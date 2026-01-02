
import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const NewLaunches = () => {
  const newProducts = [
    {
      id: 1,
      name: 'Baby Dry Sheets',
      description: 'Super absorbent and super soft baby care sheets that keep your baby dry and comfortable all night long.',
      image: '/lovable-uploads/a2f153ff-d323-4e44-a11a-3dddb4d12628.png',
      features: [
        'Super absorbent micro fabric top layer',
        'Capable of absorbing 8x its weight in liquid',
        'Soft, gentle, and comfortable for baby\'s skin'
      ],
      price: '₹450',
      rating: 5,
      launchDate: 'April 2023'
    },
    {
      id: 2,
      name: 'Baby Cotton Fabric',
      description: 'Premium quality cotton fabrics for baby\'s delicate skin, ensuring maximum comfort and breathability.',
      image: '/lovable-uploads/0f19c406-6c08-4715-b290-3eafc9a6a49b.png',
      features: [
        'Made with 100% organic cotton',
        'Hypoallergenic and safe for sensitive skin',
        'Available in various cute designs and colors'
      ],
      price: '₹620',
      rating: 4.8,
      launchDate: 'May 2023'
    },
    {
      id: 3,
      name: 'Baby Care Kit',
      description: 'Complete care kit containing essential items for newborn babies. The perfect gift for new parents.',
      image: '/lovable-uploads/a900b056-d02e-443f-b675-d8cbd693cde5.png',
      features: [
        'Contains baby wipes, lotions, and essential care items',
        'Compact storage box included',
        'Dermatologically tested products'
      ],
      price: '₹1,250',
      rating: 4.9,
      launchDate: 'June 2023'
    },
    {
      id: 4,
      name: 'Pregnancy Care Bundle',
      description: 'A complete package of essential items for mothers during pregnancy, designed to provide comfort and support.',
      image: 'https://images.unsplash.com/photo-1607614266800-85dba1b4932a?q=80&w=500&auto=format&fit=crop',
      features: [
        'Pregnancy support belt for back pain relief',
        'Stretch mark prevention oil',
        'Morning sickness relief tea blend',
        'Prenatal vitamin supplements'
      ],
      price: '₹1,899',
      rating: 4.7,
      launchDate: 'July 2023'
    },
    {
      id: 5,
      name: 'Postnatal Recovery Set',
      description: 'Specially designed products to support new mothers during the recovery phase after childbirth.',
      image: 'https://images.unsplash.com/photo-1595840012960-7051eb9c0396?q=80&w=500&auto=format&fit=crop',
      features: [
        'Herbal bath mix for healing',
        'Abdominal support band',
        'Lactation support tea',
        'Soothing nipple cream for breastfeeding mothers'
      ],
      price: '₹2,100',
      rating: 4.9,
      launchDate: 'August 2023'
    },
    {
      id: 6,
      name: 'Baby Sleep Aid Lamp',
      description: 'Gentle, soothing night lamp with soft sounds to help your baby sleep peacefully through the night.',
      image: 'https://images.unsplash.com/photo-1555240746-357cbd28ee98?q=80&w=500&auto=format&fit=crop',
      features: [
        'Soft, adjustable lighting',
        'Pre-programmed lullabies and white noise',
        'Timer function for automatic shut-off',
        'USB rechargeable battery'
      ],
      price: '₹1,750',
      rating: 4.6,
      launchDate: 'September 2023'
    }
  ];

  const renderRating = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={`star-${i}`} className="text-yellow-500">★</span>);
    }
    
    if (hasHalfStar) {
      stars.push(<span key="half-star" className="text-yellow-500">★</span>);
    }
    
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="text-gray-300">★</span>);
    }
    
    return <div className="flex">{stars} <span className="text-gray-500 text-sm ml-1">({rating})</span></div>;
  };
  
  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-chiranjeeva-green-dark py-20 text-white">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-playfair mb-4">Newly Launched Products</h1>
          <p className="max-w-2xl mx-auto text-lg text-white/80">
            Discover our latest innovations in maternal and infant care
          </p>
        </div>
      </div>
      
      {/* Featured Launch */}
      <section className="py-16 bg-gradient-to-b from-white to-chiranjeeva-cream">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="relative">
              <div className="absolute -top-5 -left-5 bg-chiranjeeva-gold text-chiranjeeva-brown py-1 px-4 rounded-full font-medium z-10">
                Featured Launch
              </div>
              <div className="rounded-lg overflow-hidden shadow-xl transition-all duration-500 hover:shadow-2xl">
                <img 
                  src="/lovable-uploads/a2f153ff-d323-4e44-a11a-3dddb4d12628.png" 
                  alt="Baby Dry Sheets" 
                  className="w-full h-[400px] object-cover transition-transform duration-700 hover:scale-105" 
                />
              </div>
            </div>
            
            <div>
              <span className="bg-chiranjeeva-gold/20 text-chiranjeeva-brown py-1 px-3 rounded-full text-sm font-medium mb-4 inline-block">
                Latest Innovation
              </span>
              <h2 className="text-3xl md:text-4xl font-playfair mb-4">Baby Dry Sheets</h2>
              <p className="text-gray-700 mb-6">
                Our revolutionary Baby Dry Sheets are designed with super absorbent technology that keeps your baby dry 
                and comfortable throughout the night. The sheets are soft, gentle on baby's skin, and can absorb up to 
                8 times their weight in liquid, ensuring peaceful sleep for both baby and parents.
              </p>
              
              {renderRating(5)}
              
              <div className="mt-6 space-y-4">
                <div className="flex items-start">
                  <div className="bg-chiranjeeva-green/20 p-1.5 rounded-full mr-3 mt-0.5">
                    <ArrowRight size={16} className="text-chiranjeeva-green" />
                  </div>
                  <p className="text-gray-700">Super absorbent micro fabric top layer that draws moisture away from baby's skin</p>
                </div>
                <div className="flex items-start">
                  <div className="bg-chiranjeeva-green/20 p-1.5 rounded-full mr-3 mt-0.5">
                    <ArrowRight size={16} className="text-chiranjeeva-green" />
                  </div>
                  <p className="text-gray-700">Capable of absorbing 8x its weight in liquid, perfect for overnight use</p>
                </div>
                <div className="flex items-start">
                  <div className="bg-chiranjeeva-green/20 p-1.5 rounded-full mr-3 mt-0.5">
                    <ArrowRight size={16} className="text-chiranjeeva-green" />
                  </div>
                  <p className="text-gray-700">Soft, gentle, and comfortable material that's kind to baby's sensitive skin</p>
                </div>
              </div>
              
              <div className="mt-8 flex items-center gap-6">
                <span className="text-2xl font-medium text-chiranjeeva-green-dark">₹450</span>
                <Button className="bg-chiranjeeva-green hover:bg-chiranjeeva-green-dark text-white">Add to Cart</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* New Products Grid */}
      <section className="py-16 bg-chiranjeeva-cream">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">Our Latest Products</h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Explore our newest additions designed to enhance the wellbeing of mothers and babies
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newProducts.slice(1).map((product) => (
              <Card key={product.id} className="overflow-hidden transition-all duration-300 hover:shadow-lg">
                <div className="h-56 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" 
                  />
                </div>
                
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="inline-block bg-chiranjeeva-gold/20 text-chiranjeeva-brown text-xs py-1 px-2 rounded-full mb-2">
                        New • {product.launchDate}
                      </span>
                      <CardTitle>{product.name}</CardTitle>
                    </div>
                    <span className="font-medium text-chiranjeeva-green-dark">{product.price}</span>
                  </div>
                  <div className="mt-1">{renderRating(product.rating)}</div>
                </CardHeader>
                
                <CardContent>
                  <p className="text-gray-700">{product.description}</p>
                  
                  <div className="mt-4 space-y-2">
                    {product.features.map((feature, index) => (
                      <div key={index} className="flex items-start">
                        <div className="min-w-[20px] h-5 flex items-center justify-center mr-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-chiranjeeva-green"></span>
                        </div>
                        <p className="text-sm text-gray-600">{feature}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
                
                <CardFooter>
                  <Button className="w-full bg-chiranjeeva-green hover:bg-chiranjeeva-green-dark">
                    View Details
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Coming Soon Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">Coming Soon</h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Exciting new products in development - subscribe to be notified when they launch
            </p>
          </div>
          
          <div className="bg-gradient-to-r from-chiranjeeva-green-light to-chiranjeeva-green/30 p-10 rounded-xl">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-playfair text-chiranjeeva-green-dark mb-4">
                  Organic Baby Food Collection
                </h3>
                <p className="text-gray-700 mb-6">
                  Our upcoming range of organic, preservative-free baby food products made with locally sourced 
                  ingredients. Designed for various stages of your baby's development, from first foods to toddler meals.
                </p>
                
                <div className="bg-white/80 p-4 rounded-lg mb-6">
                  <h4 className="font-medium text-chiranjeeva-green-dark mb-2">Subscribe for Early Access</h4>
                  <div className="flex">
                    <input 
                      type="email" 
                      placeholder="Your email address" 
                      className="flex-1 px-4 py-2 rounded-l-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-chiranjeeva-green focus:border-transparent" 
                    />
                    <Button className="rounded-l-none bg-chiranjeeva-green hover:bg-chiranjeeva-green-dark">
                      Notify Me
                    </Button>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600">
                  Expected launch date: June 2025
                </p>
              </div>
              
              <div className="relative">
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-chiranjeeva-gold/20 rounded-full"></div>
                <img 
                  src="https://images.unsplash.com/photo-1598984793022-3be72c18c3c1?q=80&w=500&auto=format&fit=crop" 
                  alt="Baby Food Collection Coming Soon" 
                  className="rounded-lg shadow-lg w-full h-[300px] object-cover relative z-10" 
                />
                <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-chiranjeeva-cream rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </>
  );
};

export default NewLaunches;
