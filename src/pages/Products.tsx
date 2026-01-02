import React, { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Star, ShoppingBag, Baby } from 'lucide-react';

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('baby-care');
  
  useEffect(() => {
    // Set active category from URL hash if present
    if (window.location.hash) {
      const hash = window.location.hash.substring(1);
      if (['baby-care', 'women-care', 'pharmaceuticals', 'wellness'].includes(hash)) {
        setActiveCategory(hash);
      }
    }
    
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
  
  const categories = [
    { id: 'baby-care', name: 'Baby Care Products' },
    { id: 'women-care', name: 'Pregnant/Women Healthcare' },
    { id: 'pharmaceuticals', name: 'Pharmaceuticals' },
    { id: 'wellness', name: 'Wellness Products for Moms' },
  ];
  
  const productsByCategory = {
    'baby-care': [
      {
        id: 1,
        name: 'Baby Massage Oil',
        description: 'Enriched with sesame and coconut oils to nourish baby\'s delicate skin. Gentle, natural formula promotes relaxation and bonding.',
        image: 'https://images.unsplash.com/photo-1607614266800-85dba1b4932a?q=80&w=500&auto=format&fit=crop',
        price: '₹450',
        rating: 5,
        isBestseller: true,
        ingredients: 'Sesame oil, Coconut oil, Almond oil, Natural vitamin E'
      },
      {
        id: 2,
        name: 'Baby Bath & Shampoo',
        description: 'Gentle, tear-free formula with chamomile and aloe vera to cleanse and soothe. Free from harsh chemicals and artificial fragrances.',
        image: 'https://images.unsplash.com/photo-1594918195010-869d39c198e9?q=80&w=500&auto=format&fit=crop',
        price: '₹380',
        rating: 4.8,
        isBestseller: false,
        ingredients: 'Purified water, Aloe vera extract, Chamomile extract, Mild natural surfactants'
      },
      {
        id: 3,
        name: 'Baby Talcum Powder',
        description: 'Made with natural clay minerals to absorb moisture and prevent diaper rash. Free from asbestos and other harmful ingredients.',
        image: 'https://images.unsplash.com/photo-1549298222-1c31e8915347?q=80&w=500&auto=format&fit=crop',
        price: '₹320',
        rating: 4.7,
        isBestseller: false,
        ingredients: 'Natural clay minerals, Corn starch, Zinc oxide, Calendula extract'
      },
      {
        id: 4,
        name: 'Baby Diaper Rash Cream',
        description: 'Protective barrier cream with zinc oxide and calendula to soothe irritated skin and prevent diaper rash. Fast-acting relief.',
        image: 'https://images.unsplash.com/photo-1629762247525-94512244f5ef?q=80&w=500&auto=format&fit=crop',
        price: '₹400',
        rating: 4.9,
        isBestseller: true,
        ingredients: 'Zinc oxide, Calendula extract, Shea butter, Coconut oil, Beeswax'
      },
      {
        id: 5,
        name: 'Baby Lotion',
        description: 'Ultra-gentle moisturizing lotion specially formulated for baby\'s sensitive skin. Keeps skin soft and hydrated all day.',
        image: 'https://images.unsplash.com/photo-1594281950115-63271f4d1fdc?q=80&w=500&auto=format&fit=crop',
        price: '₹350',
        rating: 4.6,
        isBestseller: false,
        ingredients: 'Aloe vera, Shea butter, Jojoba oil, Chamomile extract, Vitamin E'
      },
      {
        id: 6,
        name: 'Teething Gel',
        description: 'Natural herbal gel to soothe teething discomfort. Safe for babies with no harmful chemicals or numbing agents.',
        image: 'https://images.unsplash.com/photo-1632224308215-fad60848252c?q=80&w=500&auto=format&fit=crop',
        price: '₹275',
        rating: 4.5,
        isBestseller: false,
        ingredients: 'Chamomile extract, Clove oil (diluted), Aloe vera gel, Glycerin'
      }
    ],
    'women-care': [
      {
        id: 5,
        name: 'Pregnancy Care Kit',
        description: 'Complete kit with everything an expectant mother needs: stretch mark oil, morning sickness tea, and prenatal supplements.',
        image: 'https://images.unsplash.com/photo-1628157588553-dd0b7f3f88ae?q=80&w=500&auto=format&fit=crop',
        price: '₹1,500'
      },
      {
        id: 6,
        name: 'Stretch Mark Prevention Oil',
        description: 'Blend of natural oils to prevent and reduce the appearance of stretch marks during and after pregnancy.',
        image: 'https://images.unsplash.com/photo-1594144532126-40a39726dd5b?q=80&w=500&auto=format&fit=crop',
        price: '₹650'
      },
      {
        id: 7,
        name: 'Morning Wellness Tea',
        description: 'Soothing blend of ginger, lemon, and mint to ease morning sickness. Safe for pregnancy and naturally caffeine-free.',
        image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=500&auto=format&fit=crop',
        price: '₹350'
      }
    ],
    'pharmaceuticals': [
      {
        id: 8,
        name: 'Prenatal Supplements',
        description: 'Comprehensive prenatal vitamin and mineral supplement to support maternal and fetal health during pregnancy.',
        image: 'https://images.unsplash.com/photo-1550831106-2747f0d6a81c?q=80&w=500&auto=format&fit=crop',
        price: '₹850'
      },
      {
        id: 9,
        name: 'Lactation Support Capsules',
        description: 'Natural herbal supplement to support healthy lactation for nursing mothers.',
        image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=500&auto=format&fit=crop',
        price: '₹750'
      }
    ],
    'wellness': [
      {
        id: 10,
        name: 'Postnatal Recovery Kit',
        description: 'Complete kit for postpartum recovery, including herbal bath, belly wrap, and recovery oil.',
        image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?q=80&w=500&auto=format&fit=crop',
        price: '₹1,800'
      },
      {
        id: 11,
        name: 'Mommy & Baby Spa Set',
        description: 'Luxurious spa set for mother and baby bonding, including bath oils, massage cream, and soft towels.',
        image: 'https://images.unsplash.com/photo-1532413992378-f169ac26fff0?q=80&w=500&auto=format&fit=crop',
        price: '₹1,200'
      }
    ]
  };
  
  const renderRatingStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const stars = [];
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={`star-${i}`} className="w-4 h-4 fill-chiranjeeva-gold text-chiranjeeva-gold" />);
    }
    
    if (hasHalfStar) {
      stars.push(
        <div key="half-star" className="relative">
          <Star className="w-4 h-4 text-chiranjeeva-gold" />
          <Star className="absolute top-0 left-0 w-4 h-4 fill-chiranjeeva-gold overflow-hidden" style={{ clipPath: 'inset(0 50% 0 0)' }} />
        </div>
      );
    }
    
    const remainingStars = 5 - stars.length;
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<Star key={`empty-star-${i}`} className="w-4 h-4 text-gray-300" />);
    }
    
    return stars;
  };
  
  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-chiranjeeva-green-dark py-20 text-white">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-playfair mb-4">Our Products</h1>
          <p className="max-w-2xl mx-auto text-lg text-white/80">
            Discover our natural, Ayurvedic-inspired range of products for mothers and babies.
          </p>
        </div>
      </div>
      
      {/* Products Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          {/* Category Navigation using Tabs */}
          <div className="mb-12">
            <Tabs 
              defaultValue={activeCategory} 
              className="w-full"
              onValueChange={(value) => {
                setActiveCategory(value);
                window.location.hash = value;
              }}
            >
              <div className="flex justify-center mb-8">
                <TabsList className="bg-chiranjeeva-cream/60">
                  {categories.map((category) => (
                    <TabsTrigger 
                      key={category.id} 
                      value={category.id}
                      className="data-[state=active]:bg-chiranjeeva-green data-[state=active]:text-white text-gray-700"
                    >
                      {category.name}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>
              
              {categories.map((category) => (
                <TabsContent key={category.id} value={category.id} className="animate-fade-in">
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {productsByCategory[category.id as keyof typeof productsByCategory].map((product: any) => (
                      <Card 
                        key={product.id}
                        className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 group animate-on-scroll"
                      >
                        <div className="relative overflow-hidden">
                          <img 
                            src={product.image}
                            alt={product.name}
                            className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          {product.isBestseller && (
                            <div className="absolute top-2 left-2 bg-chiranjeeva-green-dark text-white px-3 py-1 rounded-full text-xs font-semibold">
                              Bestseller
                            </div>
                          )}
                          <Button 
                            size="icon"
                            variant="outline" 
                            className="absolute top-2 right-2 bg-white/80 hover:bg-white hover:text-red-500 rounded-full p-1.5"
                          >
                            <Heart className="h-4 w-4" />
                          </Button>
                        </div>
                        
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start">
                            <CardTitle className="text-xl text-chiranjeeva-green-dark">{product.name}</CardTitle>
                            <span className="bg-chiranjeeva-cream text-chiranjeeva-brown px-3 py-1 rounded-full text-sm font-medium">
                              {product.price}
                            </span>
                          </div>
                          
                          {product.rating && (
                            <div className="flex items-center gap-1 mt-1">
                              {renderRatingStars(product.rating)}
                              <span className="text-xs text-gray-600 ml-1">({product.rating})</span>
                            </div>
                          )}
                        </CardHeader>
                        
                        <CardContent className="pb-4">
                          <p className="text-gray-700 mb-3">{product.description}</p>
                          
                          {product.ingredients && (
                            <div className="mt-2">
                              <p className="text-sm font-medium text-chiranjeeva-green">Key Ingredients:</p>
                              <p className="text-xs text-gray-600">{product.ingredients}</p>
                            </div>
                          )}
                        </CardContent>
                        
                        <CardFooter>
                          <Button className="w-full bg-chiranjeeva-green hover:bg-chiranjeeva-green-dark">
                            <ShoppingBag className="mr-2 h-4 w-4" /> Add to Cart
                          </Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
          
          {/* Featured Products Section */}
          <div className="mt-16 pt-10 border-t border-gray-200">
            <div className="text-center mb-10">
              <span className="text-chiranjeeva-green font-medium">Specially For You</span>
              <h2 className="section-title mx-auto">Featured Baby Products</h2>
              <p className="max-w-2xl mx-auto text-gray-600">
                Our most loved Ayurvedic baby care solutions, crafted with natural ingredients and formulated with ancient wisdom.
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-chiranjeeva-cream/50 to-chiranjeeva-green-light/30 p-6 md:p-10 rounded-2xl">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="relative animate-on-scroll">
                  <div className="absolute -top-6 -left-6 bg-chiranjeeva-gold/20 w-32 h-32 rounded-full"></div>
                  <div className="relative z-10 bg-white rounded-xl overflow-hidden shadow-lg">
                    <img 
                      src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=600&auto=format&fit=crop"
                      alt="Baby Care Collection" 
                      className="w-full h-80 object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-6 -right-6 bg-chiranjeeva-green-light/30 w-24 h-24 rounded-full"></div>
                </div>
                
                <div className="animate-on-scroll">
                  <h3 className="text-2xl font-playfair text-chiranjeeva-green-dark mb-4">
                    Complete Baby Care Collection
                  </h3>
                  <p className="text-gray-700 mb-6">
                    Our comprehensive collection of baby care essentials, formulated with natural, 
                    Ayurvedic ingredients to nurture and protect your baby's delicate skin. 
                    This carefully curated set includes our bestselling products that provide complete care.
                  </p>
                  
                  <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Baby className="text-chiranjeeva-green h-5 w-5" />
                      <h4 className="font-medium">Collection Includes:</h4>
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <li className="flex items-center gap-2 text-sm">
                        <span className="w-2 h-2 bg-chiranjeeva-green rounded-full"></span>
                        Baby Massage Oil (200ml)
                      </li>
                      <li className="flex items-center gap-2 text-sm">
                        <span className="w-2 h-2 bg-chiranjeeva-green rounded-full"></span>
                        Baby Bath & Shampoo (250ml)
                      </li>
                      <li className="flex items-center gap-2 text-sm">
                        <span className="w-2 h-2 bg-chiranjeeva-green rounded-full"></span>
                        Baby Talcum Powder (150g)
                      </li>
                      <li className="flex items-center gap-2 text-sm">
                        <span className="w-2 h-2 bg-chiranjeeva-green rounded-full"></span>
                        Baby Diaper Rash Cream (100g)
                      </li>
                    </ul>
                  </div>
                  
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <span className="text-2xl font-medium text-chiranjeeva-green-dark">₹1,399</span>
                      <span className="text-gray-500 line-through ml-2">₹1,800</span>
                    </div>
                    <span className="bg-chiranjeeva-gold/20 text-chiranjeeva-brown px-3 py-1 rounded-full text-sm font-medium">
                      Save ₹401
                    </span>
                  </div>
                  
                  <Button className="btn-primary w-full">Add Collection to Cart</Button>
                </div>
              </div>
            </div>
          </div>
          
          {/* New Launch Section */}
          {activeCategory === 'women-care' && (
            <div id="new-launch" className="mt-16 border-t border-gray-200 pt-16 animate-on-scroll">
              <div className="text-center mb-8">
                <span className="bg-chiranjeeva-gold/20 text-chiranjeeva-brown py-1 px-4 rounded-full text-sm font-medium">
                  New Launch
                </span>
                <h2 className="text-3xl font-playfair font-medium mt-3">Complete Pregnancy Care Kit</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <img 
                    src="https://images.unsplash.com/photo-1628157588553-dd0b7f3f88ae?q=80&w=600&auto=format&fit=crop"
                    alt="Pregnancy Care Kit"
                    className="rounded-lg shadow-md w-full"
                  />
                </div>
                <div>
                  <p className="text-gray-700 mb-4">
                    Our most comprehensive solution for expectant mothers, combining everything needed for a 
                    comfortable and healthy pregnancy journey. This carefully curated kit includes our best-selling 
                    products to address the most common pregnancy concerns.
                  </p>
                  
                  <div className="bg-chiranjeeva-cream p-4 rounded-md mb-4">
                    <h4 className="font-medium mb-2">Kit Contents:</h4>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Morning Wellness Tea (30 sachets)</li>
                      <li>Stretch Mark Prevention Oil (200ml)</li>
                      <li>Prenatal Nutritional Supplements (60 capsules)</li>
                      <li>Pregnancy Journal & Wellness Guide</li>
                      <li>Relaxation Essential Oil Blend (15ml)</li>
                    </ul>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-medium text-chiranjeeva-green-dark">₹1,999</span>
                    <span className="text-gray-500 line-through">₹2,500</span>
                  </div>
                  
                  <button className="btn-primary w-full">Add to Cart</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
      
      <Footer />
    </>
  );
};

export default Products;
