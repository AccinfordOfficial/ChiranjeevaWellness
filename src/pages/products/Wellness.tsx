
import React from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Star, ShoppingBag, Flower } from 'lucide-react';

const Wellness = () => {
  const products = [
    {
      id: 1,
      name: 'Postnatal Recovery Kit',
      description: 'Complete kit for postpartum recovery, including herbal bath, belly wrap, and recovery oil.',
      image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?q=80&w=500&auto=format&fit=crop',
      price: '₹1,800',
      rating: 4.9,
      isBestseller: true,
      ingredients: 'Various natural ingredients tailored for postpartum recovery',
      benefits: [
        'Speeds up recovery after childbirth',
        'Reduces postpartum discomfort',
        'Helps restore abdominal strength',
        'Promotes emotional wellbeing'
      ]
    },
    {
      id: 2,
      name: 'Mommy & Baby Spa Set',
      description: 'Luxurious spa set for mother and baby bonding, including bath oils, massage cream, and soft towels.',
      image: 'https://images.unsplash.com/photo-1532413992378-f169ac26fff0?q=80&w=500&auto=format&fit=crop',
      price: '₹1,200',
      rating: 4.7,
      ingredients: 'Natural oils, Essential oils (diluted), Shea butter, Aloe vera',
      benefits: [
        'Creates bonding experience for mother and baby',
        'Promotes relaxation and stress relief',
        'Nourishes skin for both mother and baby',
        'Perfect gift for new mothers'
      ]
    },
    {
      id: 3,
      name: 'Maternity Relaxation Set',
      description: 'Complete relaxation kit for expectant mothers, with massage oil, bath salts, and aromatherapy candle.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=500&auto=format&fit=crop',
      price: '₹950',
      rating: 4.6,
      ingredients: 'Natural plant oils, Epsom salt, Essential oils, Soy wax',
      benefits: [
        'Relieves pregnancy-related stress and anxiety',
        'Soothes tired muscles and aching joints',
        'Creates a calming atmosphere for relaxation',
        'Safe, pregnancy-friendly formulations'
      ]
    },
    {
      id: 4,
      name: 'Mother\'s Wellness Tea Collection',
      description: 'Collection of herbal teas formulated for different stages of motherhood: pregnancy, lactation, and recovery.',
      image: 'https://images.unsplash.com/photo-1563911892437-1feda0179e1b?q=80&w=500&auto=format&fit=crop',
      price: '₹680',
      rating: 4.8,
      ingredients: 'Various organic herbs specific to each blend',
      benefits: [
        'Addresses specific needs during different stages',
        'Caffeine-free and safe during pregnancy and breastfeeding',
        'Naturally supports maternal health',
        'Delicious and comforting flavors'
      ]
    },
    {
      id: 5,
      name: 'Self-Care Journal for New Moms',
      description: 'Guided journal with prompts, affirmations, and wellness tracking for new mothers.',
      image: '/lovable-uploads/a387cdab-da57-42d5-adb6-3a7602fbe148.png',
      price: '₹480',
      rating: 4.5,
      isBestseller: true,
      features: [
        'Weekly reflection prompts',
        'Habit and mood tracking pages',
        'Self-care ideas and exercises',
        'Affirmations for new mothers'
      ]
    },
    {
      id: 6,
      name: 'Postpartum Comfort Cushion',
      description: 'Ergonomically designed cushion to provide comfort during postpartum recovery. Relieves sitting discomfort.',
      image: 'https://images.unsplash.com/photo-1631275040707-7f9f4b2ee8c4?q=80&w=500&auto=format&fit=crop',
      price: '₹850',
      rating: 4.7,
      features: [
        'Ergonomic design for maximum comfort',
        'Soft, breathable cover',
        'Machine washable',
        'Provides relief for postpartum discomfort'
      ]
    }
  ];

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
          <h1 className="text-4xl md:text-5xl font-playfair mb-4">Wellness Products for Mothers</h1>
          <p className="max-w-2xl mx-auto text-lg text-white/80">
            Complete care kits and special packages for maternal wellbeing and self-care
          </p>
        </div>
      </div>
      
      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-playfair text-chiranjeeva-green-dark mb-6">Nurturing the Nurturer</h2>
              <p className="mb-4 text-gray-700">
                Motherhood is a journey of giving - your time, energy, and love. At Chiranjeeva Wellness, 
                we believe that mothers deserve care and nurturing too. Our wellness product range is 
                designed specifically to support mothers' physical and emotional wellbeing.
              </p>
              <p className="mb-6 text-gray-700">
                From luxurious self-care kits to practical comfort solutions, each product in our wellness 
                line helps mothers take a moment for themselves amidst the beautiful chaos of motherhood. 
                Because when mothers thrive, families flourish.
              </p>
              <div className="bg-chiranjeeva-cream/50 p-6 rounded-lg">
                <h3 className="font-medium text-lg mb-3 text-chiranjeeva-green-dark">Our Wellness Philosophy:</h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                    </div>
                    <span className="text-gray-700">Self-care is essential, not indulgent</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                    </div>
                    <span className="text-gray-700">Holistic wellness encompasses body, mind, and spirit</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                    </div>
                    <span className="text-gray-700">Natural solutions support the body's own healing processes</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                    </div>
                    <span className="text-gray-700">Small moments of care create lasting wellbeing</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg overflow-hidden h-64">
                <img 
                  src="/lovable-uploads/a387cdab-da57-42d5-adb6-3a7602fbe148.png" 
                  alt="Mother Wellness" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-64 translate-y-8">
                <img 
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=500&auto=format&fit=crop" 
                  alt="Relaxation Set" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-64 -translate-y-8">
                <img 
                  src="https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?q=80&w=500&auto=format&fit=crop" 
                  alt="Postnatal Kit" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-64">
                <img 
                  src="https://images.unsplash.com/photo-1532413992378-f169ac26fff0?q=80&w=500&auto=format&fit=crop" 
                  alt="Spa Set" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Products Section */}
      <section className="py-16 bg-chiranjeeva-cream/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">Our Wellness Collection</h2>
            <p className="max-w-2xl mx-auto text-gray-700">
              Thoughtfully curated products to support maternal wellbeing at every stage
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Card 
                key={product.id}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 group"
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
                  
                  {product.benefits && (
                    <div className="mt-3">
                      <p className="text-sm font-medium text-chiranjeeva-green">Benefits:</p>
                      <ul className="mt-1">
                        {product.benefits.map((benefit, index) => (
                          <li key={index} className="text-xs text-gray-600 flex items-start">
                            <span className="text-chiranjeeva-green mr-1">•</span> {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {product.features && (
                    <div className="mt-3">
                      <p className="text-sm font-medium text-chiranjeeva-green">Features:</p>
                      <ul className="mt-1">
                        {product.features.map((feature, index) => (
                          <li key={index} className="text-xs text-gray-600 flex items-start">
                            <span className="text-chiranjeeva-green mr-1">•</span> {feature}
                          </li>
                        ))}
                      </ul>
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
        </div>
      </section>
      
      {/* Self-Care Practices Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">Self-Care Practices for Mothers</h2>
            <p className="max-w-2xl mx-auto text-gray-700">
              Simple ways to incorporate wellness into your daily routine
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-chiranjeeva-green-light/20 p-6 rounded-lg">
              <div className="w-12 h-12 rounded-full bg-chiranjeeva-green flex items-center justify-center mb-4">
                <Flower className="text-white h-6 w-6" />
              </div>
              <h3 className="text-xl font-medium text-chiranjeeva-green-dark mb-3">Morning Ritual</h3>
              <p className="text-gray-700 mb-4">
                Start your day with intention, even if just for a few minutes. Sip a cup of our Mother's 
                Wellness Tea, set an intention for the day, and take a few deep breaths before diving into 
                your responsibilities.
              </p>
              <p className="text-sm text-gray-600">
                <strong>Recommended:</strong> Mother's Wellness Tea Collection, Self-Care Journal
              </p>
            </div>
            
            <div className="bg-chiranjeeva-cream/50 p-6 rounded-lg">
              <div className="w-12 h-12 rounded-full bg-chiranjeeva-green flex items-center justify-center mb-4">
                <Flower className="text-white h-6 w-6" />
              </div>
              <h3 className="text-xl font-medium text-chiranjeeva-green-dark mb-3">Evening Wind Down</h3>
              <p className="text-gray-700 mb-4">
                Create a calming bedtime routine to signal to your body it's time to rest. 
                A warm bath with our aromatherapy products, gentle stretching, or a few minutes of 
                journaling can help transition from busy mom to restful sleep.
              </p>
              <p className="text-sm text-gray-600">
                <strong>Recommended:</strong> Maternity Relaxation Set, Mommy & Baby Spa Set
              </p>
            </div>
            
            <div className="bg-chiranjeeva-gold/10 p-6 rounded-lg">
              <div className="w-12 h-12 rounded-full bg-chiranjeeva-green flex items-center justify-center mb-4">
                <Flower className="text-white h-6 w-6" />
              </div>
              <h3 className="text-xl font-medium text-chiranjeeva-green-dark mb-3">Recovery Focus</h3>
              <p className="text-gray-700 mb-4">
                The postpartum period requires special attention to healing. Set aside time each day to 
                tend to your physical recovery with our specially formulated postpartum products designed 
                to support your body's natural healing process.
              </p>
              <p className="text-sm text-gray-600">
                <strong>Recommended:</strong> Postnatal Recovery Kit, Postpartum Comfort Cushion
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Gift Sets Section */}
      <section className="py-16 bg-chiranjeeva-cream/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">Perfect Gifts for New Mothers</h2>
            <p className="max-w-2xl mx-auto text-gray-700">
              Thoughtful wellness gifts to celebrate and support new moms
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-playfair text-chiranjeeva-green-dark mb-4">
                  Special Gift Collections
                </h3>
                <p className="text-gray-700 mb-6">
                  Looking for the perfect gift for a new or expectant mother in your life? Our specially 
                  curated gift sets combine our most loved products to provide comprehensive support and 
                  a touch of luxury during this special time.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="min-w-[24px] h-6 flex items-center justify-center mr-2">
                      <div className="w-4 h-4 rounded-full bg-chiranjeeva-gold flex items-center justify-center">
                        <span className="text-white text-xs font-medium">1</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-chiranjeeva-green-dark">Expectant Mother Gift Box</h4>
                      <p className="text-sm text-gray-700">Contains Maternity Relaxation Set, Self-Care Journal, and Morning Wellness Tea</p>
                      <p className="text-sm font-medium text-chiranjeeva-brown">₹1,950</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="min-w-[24px] h-6 flex items-center justify-center mr-2">
                      <div className="w-4 h-4 rounded-full bg-chiranjeeva-gold flex items-center justify-center">
                        <span className="text-white text-xs font-medium">2</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-chiranjeeva-green-dark">New Mother Recovery Set</h4>
                      <p className="text-sm text-gray-700">Contains Postnatal Recovery Kit, Lactation Support Capsules, and Postpartum Comfort Cushion</p>
                      <p className="text-sm font-medium text-chiranjeeva-brown">₹2,850</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="min-w-[24px] h-6 flex items-center justify-center mr-2">
                      <div className="w-4 h-4 rounded-full bg-chiranjeeva-gold flex items-center justify-center">
                        <span className="text-white text-xs font-medium">3</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-chiranjeeva-green-dark">Mother & Baby Bonding Collection</h4>
                      <p className="text-sm text-gray-700">Contains Mommy & Baby Spa Set, Baby Massage Oil, and Self-Care Journal</p>
                      <p className="text-sm font-medium text-chiranjeeva-brown">₹1,780</p>
                    </div>
                  </div>
                </div>
                
                <Button className="mt-6 bg-chiranjeeva-green hover:bg-chiranjeeva-green-dark">
                  View All Gift Collections
                </Button>
              </div>
              
              <div className="relative">
                <div className="absolute -top-6 -left-6 bg-chiranjeeva-gold/20 w-32 h-32 rounded-full"></div>
                <div className="absolute -bottom-6 -right-6 bg-chiranjeeva-green-light/30 w-24 h-24 rounded-full"></div>
                <img 
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop"
                  alt="Wellness Gift Collection" 
                  className="rounded-xl shadow-lg relative z-10"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </>
  );
};

export default Wellness;
