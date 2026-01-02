
import React from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Star, ShoppingBag, Info } from 'lucide-react';

const Pharmaceuticals = () => {
  const products = [
    {
      id: 1,
      name: 'Prenatal Supplements',
      description: 'Comprehensive prenatal vitamin and mineral supplement to support maternal and fetal health during pregnancy.',
      image: 'https://images.unsplash.com/photo-1550831106-2747f0d6a81c?q=80&w=500&auto=format&fit=crop',
      price: '₹850',
      rating: 4.8,
      isBestseller: true,
      ingredients: 'Folic Acid, Iron, Calcium, Vitamin D3, DHA, Zinc, Magnesium, Iodine',
      benefits: [
        'Supports healthy fetal development',
        'Prevents neural tube defects',
        'Maintains maternal health during pregnancy',
        'Easy to digest formula reduces nausea'
      ]
    },
    {
      id: 2,
      name: 'Lactation Support Capsules',
      description: 'Natural herbal supplement to support healthy lactation for nursing mothers.',
      image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=500&auto=format&fit=crop',
      price: '₹750',
      rating: 4.7,
      ingredients: 'Fenugreek, Blessed Thistle, Fennel Seeds, Moringa, Shatavari',
      benefits: [
        'Enhances milk production naturally',
        'Improves quality of breast milk',
        'Rich in nutrients to support maternal health',
        'Easy to take capsule form'
      ]
    },
    {
      id: 3,
      name: 'Ashwagandha Tablets',
      description: 'Traditional adaptogenic herb to help the body manage stress and support overall wellness for new mothers.',
      image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=500&auto=format&fit=crop',
      price: '₹650',
      rating: 4.9,
      ingredients: 'Organic Ashwagandha Root Extract, Natural Excipients',
      benefits: [
        'Helps reduce stress and anxiety',
        'Improves energy levels and reduces fatigue',
        'Supports immune function',
        'Promotes better sleep quality'
      ]
    },
    {
      id: 4,
      name: 'Digestive Wellness Syrup',
      description: 'Ayurvedic formulation to support digestive health in pregnant women and new mothers.',
      image: 'https://images.unsplash.com/photo-1563203369-26f2e4a5ccf7?q=80&w=500&auto=format&fit=crop',
      price: '₹550',
      rating: 4.5,
      ingredients: 'Amla, Aloe Vera, Triphala, Fennel, Honey',
      benefits: [
        'Relieves common digestive issues during pregnancy',
        'Prevents constipation',
        'Supports nutrient absorption',
        'Pleasant taste and easy to consume'
      ]
    },
    {
      id: 5,
      name: 'Postnatal Recovery Tonic',
      description: 'Traditional restorative herbal tonic to support recovery and replenishment after childbirth.',
      image: '/lovable-uploads/a900b056-d02e-443f-b675-d8cbd693cde5.png',
      price: '₹950',
      rating: 4.8,
      isBestseller: true,
      ingredients: 'Shatavari, Ashwagandha, Ghee, Jaggery, Dates, Almonds, Saffron',
      benefits: [
        'Restores energy and strength after delivery',
        'Supports hormonal balance',
        'Promotes tissue healing and recovery',
        'Traditional recipe based on ancient wisdom'
      ]
    },
    {
      id: 6,
      name: 'Immunity Support Drops',
      description: 'Herbal drops to boost immunity for infants and young children. Safe, gentle formula with natural ingredients.',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop',
      price: '₹480',
      rating: 4.6,
      ingredients: 'Tulsi, Amla, Giloy, Honey (for children over 1 year)',
      benefits: [
        'Strengthens natural immune defenses',
        'Safe for infants over 3 months',
        'Protects against seasonal illnesses',
        'Free from artificial preservatives and additives'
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
          <h1 className="text-4xl md:text-5xl font-playfair mb-4">Pharmaceutical Products</h1>
          <p className="max-w-2xl mx-auto text-lg text-white/80">
            Ayurvedic supplements and medicinal formulations for mother and child wellness
          </p>
        </div>
      </div>
      
      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 grid grid-cols-2 gap-4">
              <div className="rounded-lg overflow-hidden h-64">
                <img 
                  src="/lovable-uploads/a900b056-d02e-443f-b675-d8cbd693cde5.png" 
                  alt="Ayurvedic Products" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-64 translate-y-8">
                <img 
                  src="https://images.unsplash.com/photo-1563203369-26f2e4a5ccf7?q=80&w=500&auto=format&fit=crop" 
                  alt="Herbal Medicine" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-64 -translate-y-8">
                <img 
                  src="https://images.unsplash.com/photo-1550831106-2747f0d6a81c?q=80&w=500&auto=format&fit=crop" 
                  alt="Supplements" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-64">
                <img 
                  src="https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=500&auto=format&fit=crop" 
                  alt="Natural Products" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div className="order-1 md:order-2">
              <h2 className="text-3xl font-playfair text-chiranjeeva-green-dark mb-6">Ancient Wisdom, Modern Science</h2>
              <p className="mb-4 text-gray-700">
                At Chiranjeeva Wellness, we combine the time-tested knowledge of Ayurvedic medicine with 
                modern pharmaceutical standards to create safe, effective supplements for mothers and babies.
              </p>
              <p className="mb-6 text-gray-700">
                Our pharmaceutical range includes carefully formulated supplements, tonics, and medicinal 
                preparations that address specific health needs during pregnancy, postpartum, and early 
                childhood. Each product undergoes rigorous quality testing and is made with pure, natural ingredients.
              </p>
              
              <div className="bg-chiranjeeva-cream/50 p-6 rounded-lg">
                <h3 className="font-medium text-lg mb-3 text-chiranjeeva-green-dark">Our Quality Promise:</h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                    </div>
                    <span className="text-gray-700">Formulated by experienced Ayurvedic physicians</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                    </div>
                    <span className="text-gray-700">Manufactured in GMP-certified facilities</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                    </div>
                    <span className="text-gray-700">Tested for purity and potency</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                    </div>
                    <span className="text-gray-700">Free from harmful additives and preservatives</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Products Section */}
      <section className="py-16 bg-chiranjeeva-cream/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">Our Pharmaceutical Range</h2>
            <p className="max-w-2xl mx-auto text-gray-700">
              Natural supplements and tonics to support health and wellness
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
      
      {/* Ayurvedic Wisdom Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">Ayurvedic Principles in Our Products</h2>
            <p className="max-w-2xl mx-auto text-gray-700">
              Understanding the ancient wisdom behind our modern formulations
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-chiranjeeva-green-light/20 p-6 rounded-lg">
              <div className="w-12 h-12 rounded-full bg-chiranjeeva-green flex items-center justify-center mb-4">
                <Info className="text-white h-6 w-6" />
              </div>
              <h3 className="text-xl font-medium text-chiranjeeva-green-dark mb-3">Doshas & Balance</h3>
              <p className="text-gray-700">
                Our formulations consider the three doshas - Vata, Pitta, and Kapha - which represent 
                different energies in the body. Maintaining their balance is key to good health, especially 
                during pregnancy and postpartum when significant bodily changes occur.
              </p>
            </div>
            
            <div className="bg-chiranjeeva-cream/50 p-6 rounded-lg">
              <div className="w-12 h-12 rounded-full bg-chiranjeeva-green flex items-center justify-center mb-4">
                <Info className="text-white h-6 w-6" />
              </div>
              <h3 className="text-xl font-medium text-chiranjeeva-green-dark mb-3">Whole Plant Approach</h3>
              <p className="text-gray-700">
                Unlike conventional medicine that often isolates active compounds, Ayurveda uses whole 
                plant extracts. This preserves the natural synergy between components and reduces side 
                effects, making our products safer for mothers and babies.
              </p>
            </div>
            
            <div className="bg-chiranjeeva-gold/10 p-6 rounded-lg">
              <div className="w-12 h-12 rounded-full bg-chiranjeeva-green flex items-center justify-center mb-4">
                <Info className="text-white h-6 w-6" />
              </div>
              <h3 className="text-xl font-medium text-chiranjeeva-green-dark mb-3">Personalized Health</h3>
              <p className="text-gray-700">
                Ayurveda recognizes that each individual is unique. Our product range offers options to 
                address specific concerns and constitutions, allowing for a more personalized approach 
                to maternal and infant health.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Usage Guidelines Section */}
      <section className="py-16 bg-chiranjeeva-cream/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">Usage Guidelines</h2>
            <p className="max-w-2xl mx-auto text-gray-700">
              Important information for safe and effective use of our products
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-medium text-chiranjeeva-green-dark mb-4">General Recommendations</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="min-w-[24px] h-6 flex items-center justify-center mr-2">
                      <span className="w-2 h-2 rounded-full bg-chiranjeeva-green"></span>
                    </div>
                    <p className="text-gray-700">Always consult with your healthcare provider before starting any supplement, especially during pregnancy</p>
                  </li>
                  <li className="flex items-start">
                    <div className="min-w-[24px] h-6 flex items-center justify-center mr-2">
                      <span className="w-2 h-2 rounded-full bg-chiranjeeva-green"></span>
                    </div>
                    <p className="text-gray-700">Follow recommended dosage instructions carefully</p>
                  </li>
                  <li className="flex items-start">
                    <div className="min-w-[24px] h-6 flex items-center justify-center mr-2">
                      <span className="w-2 h-2 rounded-full bg-chiranjeeva-green"></span>
                    </div>
                    <p className="text-gray-700">Store products in a cool, dry place away from direct sunlight</p>
                  </li>
                  <li className="flex items-start">
                    <div className="min-w-[24px] h-6 flex items-center justify-center mr-2">
                      <span className="w-2 h-2 rounded-full bg-chiranjeeva-green"></span>
                    </div>
                    <p className="text-gray-700">Discontinue use if you experience any adverse reactions</p>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-medium text-chiranjeeva-green-dark mb-4">Special Considerations</h3>
                <div className="space-y-4">
                  <div className="p-4 border border-chiranjeeva-green/20 rounded-lg">
                    <h4 className="font-medium text-chiranjeeva-green">During Pregnancy:</h4>
                    <p className="text-gray-700 text-sm">Some herbal supplements are not recommended during the first trimester. Always check product labels for pregnancy-specific guidance.</p>
                  </div>
                  
                  <div className="p-4 border border-chiranjeeva-green/20 rounded-lg">
                    <h4 className="font-medium text-chiranjeeva-green">While Breastfeeding:</h4>
                    <p className="text-gray-700 text-sm">Most of our lactation products are designed to be safe during breastfeeding, but always monitor your baby for any unusual reactions.</p>
                  </div>
                  
                  <div className="p-4 border border-chiranjeeva-green/20 rounded-lg">
                    <h4 className="font-medium text-chiranjeeva-green">For Infants:</h4>
                    <p className="text-gray-700 text-sm">Products for babies under 6 months should only be used under direct supervision of a pediatrician or healthcare provider.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </>
  );
};

export default Pharmaceuticals;
