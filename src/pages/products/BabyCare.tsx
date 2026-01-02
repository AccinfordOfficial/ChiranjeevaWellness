
import React from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Star, ShoppingBag } from 'lucide-react';

const BabyCare = () => {
  const products = [
    {
      id: 1,
      name: 'Baby Massage Oil',
      description: 'Enriched with sesame and coconut oils to nourish baby\'s delicate skin. Gentle, natural formula promotes relaxation and bonding.',
      image: 'https://images.unsplash.com/photo-1607614266800-85dba1b4932a?q=80&w=500&auto=format&fit=crop',
      price: '₹450',
      rating: 5,
      isBestseller: true,
      ingredients: 'Sesame oil, Coconut oil, Almond oil, Natural vitamin E',
      benefits: [
        'Moisturizes baby\'s delicate skin',
        'Promotes better sleep and relaxation',
        'Strengthens the bond between parent and baby',
        'Improves blood circulation and muscle development'
      ]
    },
    {
      id: 2,
      name: 'Baby Bath & Shampoo',
      description: 'Gentle, tear-free formula with chamomile and aloe vera to cleanse and soothe. Free from harsh chemicals and artificial fragrances.',
      image: 'https://images.unsplash.com/photo-1594918195010-869d39c198e9?q=80&w=500&auto=format&fit=crop',
      price: '₹380',
      rating: 4.8,
      ingredients: 'Purified water, Aloe vera extract, Chamomile extract, Mild natural surfactants',
      benefits: [
        'Gentle cleansing without irritation',
        'Maintains natural pH balance of baby\'s skin',
        'Tear-free formula safe for eyes',
        'Soothes sensitive skin'
      ]
    },
    {
      id: 3,
      name: 'Baby Talcum Powder',
      description: 'Made with natural clay minerals to absorb moisture and prevent diaper rash. Free from asbestos and other harmful ingredients.',
      image: 'https://images.unsplash.com/photo-1549298222-1c31e8915347?q=80&w=500&auto=format&fit=crop',
      price: '₹320',
      rating: 4.7,
      ingredients: 'Natural clay minerals, Corn starch, Zinc oxide, Calendula extract',
      benefits: [
        'Absorbs excess moisture',
        'Prevents diaper rash and skin irritation',
        'Keeps baby comfortable and dry',
        'Free from harmful talc'
      ]
    },
    {
      id: 4,
      name: 'Baby Diaper Rash Cream',
      description: 'Protective barrier cream with zinc oxide and calendula to soothe irritated skin and prevent diaper rash. Fast-acting relief.',
      image: 'https://images.unsplash.com/photo-1629762247525-94512244f5ef?q=80&w=500&auto=format&fit=crop',
      price: '₹400',
      rating: 4.9,
      isBestseller: true,
      ingredients: 'Zinc oxide, Calendula extract, Shea butter, Coconut oil, Beeswax',
      benefits: [
        'Creates a protective barrier against moisture',
        'Soothes irritated skin and reduces redness',
        'Prevents and treats diaper rash',
        'Speeds healing of affected areas'
      ]
    },
    {
      id: 5,
      name: 'Baby Lotion',
      description: 'Ultra-gentle moisturizing lotion specially formulated for baby\'s sensitive skin. Keeps skin soft and hydrated all day.',
      image: 'https://images.unsplash.com/photo-1594281950115-63271f4d1fdc?q=80&w=500&auto=format&fit=crop',
      price: '₹350',
      rating: 4.6,
      ingredients: 'Aloe vera, Shea butter, Jojoba oil, Chamomile extract, Vitamin E',
      benefits: [
        'Long-lasting hydration for baby\'s skin',
        'Protects the skin barrier',
        'Prevents dryness and flakiness',
        'Non-greasy formula that absorbs quickly'
      ]
    },
    {
      id: 6,
      name: 'Baby Dry Sheets',
      description: 'Super absorbent and super soft baby care sheets that keep your baby dry and comfortable throughout the day and night.',
      image: '/lovable-uploads/a2f153ff-d323-4e44-a11a-3dddb4d12628.png',
      price: '₹275',
      rating: 4.5,
      ingredients: 'Super absorbent polymer, Soft cotton top layer, Breathable back sheet',
      benefits: [
        'Absorbs up to 8 times its weight in liquid',
        'Keeps skin dry and prevents irritation',
        'Breathable material prevents heat rash',
        'Easy to use and dispose'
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
          <h1 className="text-4xl md:text-5xl font-playfair mb-4">Baby Care Products</h1>
          <p className="max-w-2xl mx-auto text-lg text-white/80">
            Gentle, natural products formulated for your baby's delicate skin and overall wellbeing
          </p>
        </div>
      </div>
      
      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-playfair text-chiranjeeva-green-dark mb-6">Nurturing Your Baby With Nature's Best</h2>
              <p className="mb-4 text-gray-700">
                At Chiranjeeva Wellness, we understand that your baby deserves nothing but the best. 
                Our range of baby care products is thoughtfully formulated with natural ingredients 
                derived from traditional Ayurvedic wisdom and modern scientific research.
              </p>
              <p className="mb-6 text-gray-700">
                Each product in our baby care range is crafted to be gentle on your baby's delicate 
                skin while providing effective nourishment, protection, and comfort. We carefully 
                select ingredients that are safe, non-toxic, and free from harmful chemicals.
              </p>
              <div className="bg-chiranjeeva-cream/50 p-6 rounded-lg">
                <h3 className="font-medium text-lg mb-3 text-chiranjeeva-green-dark">Our Baby Care Promise:</h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                    </div>
                    <span className="text-gray-700">Free from harsh chemicals, parabens, and sulfates</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                    </div>
                    <span className="text-gray-700">Dermatologically tested for safety on sensitive skin</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                    </div>
                    <span className="text-gray-700">Formulated with natural and organic ingredients</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                    </div>
                    <span className="text-gray-700">Gentle fragrance derived from natural essential oils</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg overflow-hidden h-64">
                <img 
                  src="https://images.unsplash.com/photo-1590586767908-52aa9d68ed6f?q=80&w=600&auto=format&fit=crop" 
                  alt="Baby Care" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-64 translate-y-8">
                <img 
                  src="https://images.unsplash.com/photo-1623105797392-e0594077df44?q=80&w=600&auto=format&fit=crop" 
                  alt="Baby Massage" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-64 -translate-y-8">
                <img 
                  src="/lovable-uploads/a2f153ff-d323-4e44-a11a-3dddb4d12628.png"
                  alt="Baby Products" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-64">
                <img 
                  src="https://images.unsplash.com/photo-1594918195010-869d39c198e9?q=80&w=600&auto=format&fit=crop" 
                  alt="Baby Bath" 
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
            <h2 className="section-title mx-auto">Our Baby Care Range</h2>
            <p className="max-w-2xl mx-auto text-gray-700">
              Discover our complete collection of baby care products designed with love and care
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
      
      {/* Usage Tips Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">Baby Care Tips</h2>
            <p className="max-w-2xl mx-auto text-gray-700">
              Expert advice on how to use our products for optimal baby care
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-chiranjeeva-green-light/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-chiranjeeva-green-dark mb-4">Baby Massage Routine</h3>
              <p className="text-gray-700 mb-4">
                Massaging your baby is a beautiful way to bond and promote healthy development. 
                Here's how to incorporate our Baby Massage Oil in your routine:
              </p>
              <ol className="space-y-2">
                <li className="flex">
                  <span className="font-medium text-chiranjeeva-green-dark mr-2">1.</span>
                  <p className="text-gray-700">Warm a small amount of oil in your palms before applying</p>
                </li>
                <li className="flex">
                  <span className="font-medium text-chiranjeeva-green-dark mr-2">2.</span>
                  <p className="text-gray-700">Use gentle, smooth strokes moving from the center outwards</p>
                </li>
                <li className="flex">
                  <span className="font-medium text-chiranjeeva-green-dark mr-2">3.</span>
                  <p className="text-gray-700">Pay special attention to joints and limbs with circular motions</p>
                </li>
                <li className="flex">
                  <span className="font-medium text-chiranjeeva-green-dark mr-2">4.</span>
                  <p className="text-gray-700">For the tummy, use clockwise circular strokes to aid digestion</p>
                </li>
                <li className="flex">
                  <span className="font-medium text-chiranjeeva-green-dark mr-2">5.</span>
                  <p className="text-gray-700">Maintain eye contact and talk soothingly to your baby during massage</p>
                </li>
              </ol>
            </div>
            
            <div className="bg-chiranjeeva-cream/50 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-chiranjeeva-green-dark mb-4">Preventing Diaper Rash</h3>
              <p className="text-gray-700 mb-4">
                Diaper rash can be uncomfortable for your baby. Follow these steps to prevent and treat it:
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-white"></div>
                  </div>
                  <span className="text-gray-700">Change diapers frequently to keep the area clean and dry</span>
                </li>
                <li className="flex items-start">
                  <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-white"></div>
                  </div>
                  <span className="text-gray-700">Gently clean with water or mild wipes during each change</span>
                </li>
                <li className="flex items-start">
                  <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-white"></div>
                  </div>
                  <span className="text-gray-700">Apply our Diaper Rash Cream as a preventive measure</span>
                </li>
                <li className="flex items-start">
                  <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-white"></div>
                  </div>
                  <span className="text-gray-700">Allow baby's skin to air-dry when possible</span>
                </li>
                <li className="flex items-start">
                  <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-white"></div>
                  </div>
                  <span className="text-gray-700">Use our talcum powder sparingly to absorb excess moisture</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-16 bg-chiranjeeva-cream/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">Frequently Asked Questions</h2>
            <p className="max-w-2xl mx-auto text-gray-700">
              Answers to common questions about our baby care products
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-medium text-chiranjeeva-green-dark mb-2">
                Are your baby products tested on animals?
              </h3>
              <p className="text-gray-700">
                No, all our products are cruelty-free. We do not test our products on animals at any stage of development.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-medium text-chiranjeeva-green-dark mb-2">
                How long do your baby products last once opened?
              </h3>
              <p className="text-gray-700">
                Most of our baby products have a shelf life of 12 months after opening. You'll find the Period After Opening (PAO) symbol on each product indicating this timeframe.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-medium text-chiranjeeva-green-dark mb-2">
                Are your products suitable for newborns?
              </h3>
              <p className="text-gray-700">
                Yes, our baby care products are gentle enough for newborns. However, we recommend performing a patch test before full application, especially for babies under 3 months.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-medium text-chiranjeeva-green-dark mb-2">
                What makes your baby products different from others in the market?
              </h3>
              <p className="text-gray-700">
                Our products combine traditional Ayurvedic wisdom with modern scientific research, using natural ingredients that are safe and effective. We focus on creating products that support the holistic development of babies while being gentle on their delicate skin.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </>
  );
};

export default BabyCare;
