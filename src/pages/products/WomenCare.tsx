
import React from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Star, ShoppingBag } from 'lucide-react';

const WomenCare = () => {
  const products = [
    {
      id: 1,
      name: 'Pregnancy Care Kit',
      description: 'Complete kit with everything an expectant mother needs: stretch mark oil, morning sickness tea, and prenatal supplements.',
      image: 'https://images.unsplash.com/photo-1628157588553-dd0b7f3f88ae?q=80&w=500&auto=format&fit=crop',
      price: '₹1,500',
      rating: 4.9,
      isBestseller: true,
      ingredients: 'Various natural ingredients for complete pregnancy care',
      benefits: [
        'Comprehensive support throughout pregnancy',
        'Reduces common discomforts of pregnancy',
        'Promotes maternal and fetal health',
        'All-natural ingredients safe for mother and baby'
      ]
    },
    {
      id: 2,
      name: 'Stretch Mark Prevention Oil',
      description: 'Blend of natural oils to prevent and reduce the appearance of stretch marks during and after pregnancy.',
      image: 'https://images.unsplash.com/photo-1594144532126-40a39726dd5b?q=80&w=500&auto=format&fit=crop',
      price: '₹650',
      rating: 4.7,
      ingredients: 'Coconut oil, Almond oil, Vitamin E, Rosehip oil, Shea butter extract',
      benefits: [
        'Prevents formation of new stretch marks',
        'Improves elasticity of skin',
        'Reduces appearance of existing stretch marks',
        'Deeply moisturizes and nourishes skin'
      ]
    },
    {
      id: 3,
      name: 'Morning Wellness Tea',
      description: 'Soothing blend of ginger, lemon, and mint to ease morning sickness. Safe for pregnancy and naturally caffeine-free.',
      image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=500&auto=format&fit=crop',
      price: '₹350',
      rating: 4.5,
      ingredients: 'Ginger, Lemongrass, Mint leaves, Chamomile, Natural lemon flavor',
      benefits: [
        'Relieves nausea and morning sickness',
        'Supports digestive health during pregnancy',
        'Caffeine-free and safe for expectant mothers',
        'Provides soothing hydration'
      ]
    },
    {
      id: 4,
      name: 'Postnatal Recovery Kit',
      description: 'Complete kit for postpartum recovery, including herbal bath, belly wrap, and recovery oil.',
      image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?q=80&w=500&auto=format&fit=crop',
      price: '₹1,800',
      rating: 4.8,
      isBestseller: true,
      ingredients: 'Various natural ingredients for complete postnatal recovery',
      benefits: [
        'Supports healing after childbirth',
        'Helps restore abdominal muscles',
        'Provides relief from discomfort',
        'Promotes overall postpartum wellness'
      ]
    },
    {
      id: 5,
      name: 'Lactation Support Blend',
      description: 'Natural herbal supplement to support healthy lactation for nursing mothers.',
      image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=500&auto=format&fit=crop',
      price: '₹750',
      rating: 4.6,
      ingredients: 'Fenugreek, Fennel seed, Blessed thistle, Moringa leaf, Shatavari',
      benefits: [
        'Enhances milk production naturally',
        'Improves quality of breast milk',
        'Supports maternal nutrition during breastfeeding',
        'Made with certified organic herbs'
      ]
    },
    {
      id: 6,
      name: 'Mommy & Baby Spa Set',
      description: 'Luxurious spa set for mother and baby bonding, including bath oils, massage cream, and soft towels.',
      image: '/lovable-uploads/0f19c406-6c08-4715-b290-3eafc9a6a49b.png',
      price: '₹1,200',
      rating: 4.9,
      ingredients: 'Various natural ingredients for mother and baby care',
      benefits: [
        'Promotes bonding between mother and baby',
        'Creates relaxing spa experience at home',
        'Nourishes skin for both mother and baby',
        'Perfect gift for new mothers'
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
          <h1 className="text-4xl md:text-5xl font-playfair mb-4">Women Care Products</h1>
          <p className="max-w-2xl mx-auto text-lg text-white/80">
            Supporting women through pregnancy, childbirth, and motherhood with natural wellness solutions
          </p>
        </div>
      </div>
      
      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl font-playfair text-chiranjeeva-green-dark mb-6">Complete Care for Mother's Journey</h2>
              <p className="mb-4 text-gray-700">
                The journey of motherhood is beautiful yet demanding. At Chiranjeeva Wellness, we've created 
                a range of products specifically designed to support women through each phase - from pregnancy 
                to postpartum recovery and beyond.
              </p>
              <p className="mb-6 text-gray-700">
                Our women's care line combines ancient Ayurvedic wisdom with modern research to address the unique 
                needs and challenges faced during this transformative time. Each product is formulated with natural, 
                safe ingredients that nurture both mother and baby.
              </p>
              <div className="bg-chiranjeeva-cream/50 p-6 rounded-lg">
                <h3 className="font-medium text-lg mb-3 text-chiranjeeva-green-dark">Our Women Care Commitment:</h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                    </div>
                    <span className="text-gray-700">Products designed by women for women's unique needs</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                    </div>
                    <span className="text-gray-700">Safe for use during pregnancy and breastfeeding</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                    </div>
                    <span className="text-gray-700">Natural formulations based on traditional wisdom</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mt-1 mr-2 h-4 w-4 rounded-full bg-chiranjeeva-green flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                    </div>
                    <span className="text-gray-700">Thoroughly tested for safety and effectiveness</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="order-1 md:order-2 grid grid-cols-2 gap-4">
              <div className="rounded-lg overflow-hidden h-64">
                <img 
                  src="https://images.unsplash.com/photo-1595840012960-7051eb9c0396?q=80&w=500&auto=format&fit=crop" 
                  alt="Pregnancy Care" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-64 translate-y-8">
                <img 
                  src="https://images.unsplash.com/photo-1574108233109-22713025f95e?q=80&w=500&auto=format&fit=crop" 
                  alt="Mother and Baby" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-64 -translate-y-8">
                <img 
                  src="/lovable-uploads/0f19c406-6c08-4715-b290-3eafc9a6a49b.png" 
                  alt="Women Care Products" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-64">
                <img 
                  src="https://images.unsplash.com/photo-1628157588553-dd0b7f3f88ae?q=80&w=500&auto=format&fit=crop" 
                  alt="Pregnancy Kit" 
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
            <h2 className="section-title mx-auto">Our Women Care Range</h2>
            <p className="max-w-2xl mx-auto text-gray-700">
              Thoughtfully designed products for every stage of a mother's journey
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
      
      {/* Trimester-wise Care Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">Trimester-wise Care Guide</h2>
            <p className="max-w-2xl mx-auto text-gray-700">
              Tailored recommendations for each stage of your pregnancy
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-chiranjeeva-green-light/20 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="h-10 w-10 rounded-full bg-chiranjeeva-green flex items-center justify-center text-white font-bold text-lg">
                  1
                </div>
                <h3 className="text-xl font-medium text-chiranjeeva-green-dark ml-3">First Trimester</h3>
              </div>
              <p className="text-gray-700 mb-4">
                The first trimester can be challenging with morning sickness and fatigue. Our products can help:
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <div className="min-w-[20px] h-5 flex items-center justify-center mr-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-chiranjeeva-green"></span>
                  </div>
                  <p className="text-gray-700"><strong>Morning Wellness Tea</strong> - Take a cup in the morning to ease nausea</p>
                </li>
                <li className="flex items-start">
                  <div className="min-w-[20px] h-5 flex items-center justify-center mr-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-chiranjeeva-green"></span>
                  </div>
                  <p className="text-gray-700"><strong>Prenatal Supplements</strong> - Support early development with essential nutrients</p>
                </li>
                <li className="flex items-start">
                  <div className="min-w-[20px] h-5 flex items-center justify-center mr-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-chiranjeeva-green"></span>
                  </div>
                  <p className="text-gray-700"><strong>Stretch Mark Prevention Oil</strong> - Start early to prepare your skin</p>
                </li>
              </ul>
            </div>
            
            <div className="bg-chiranjeeva-cream/50 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="h-10 w-10 rounded-full bg-chiranjeeva-green flex items-center justify-center text-white font-bold text-lg">
                  2
                </div>
                <h3 className="text-xl font-medium text-chiranjeeva-green-dark ml-3">Second Trimester</h3>
              </div>
              <p className="text-gray-700 mb-4">
                As your baby grows, your body needs additional support during the second trimester:
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <div className="min-w-[20px] h-5 flex items-center justify-center mr-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-chiranjeeva-green"></span>
                  </div>
                  <p className="text-gray-700"><strong>Stretch Mark Prevention Oil</strong> - Use daily as your belly expands</p>
                </li>
                <li className="flex items-start">
                  <div className="min-w-[20px] h-5 flex items-center justify-center mr-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-chiranjeeva-green"></span>
                  </div>
                  <p className="text-gray-700"><strong>Pregnancy Care Kit</strong> - Complete nutrition and skincare support</p>
                </li>
                <li className="flex items-start">
                  <div className="min-w-[20px] h-5 flex items-center justify-center mr-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-chiranjeeva-green"></span>
                  </div>
                  <p className="text-gray-700"><strong>Body Massage Oil</strong> - Relieve backaches and promote relaxation</p>
                </li>
              </ul>
            </div>
            
            <div className="bg-chiranjeeva-gold/10 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="h-10 w-10 rounded-full bg-chiranjeeva-green flex items-center justify-center text-white font-bold text-lg">
                  3
                </div>
                <h3 className="text-xl font-medium text-chiranjeeva-green-dark ml-3">Third Trimester</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Prepare for delivery and early postpartum days with our third trimester recommendations:
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <div className="min-w-[20px] h-5 flex items-center justify-center mr-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-chiranjeeva-green"></span>
                  </div>
                  <p className="text-gray-700"><strong>Stretch Mark Prevention Oil</strong> - Continue daily application</p>
                </li>
                <li className="flex items-start">
                  <div className="min-w-[20px] h-5 flex items-center justify-center mr-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-chiranjeeva-green"></span>
                  </div>
                  <p className="text-gray-700"><strong>Postnatal Recovery Kit</strong> - Have it ready for after delivery</p>
                </li>
                <li className="flex items-start">
                  <div className="min-w-[20px] h-5 flex items-center justify-center mr-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-chiranjeeva-green"></span>
                  </div>
                  <p className="text-gray-700"><strong>Lactation Support Blend</strong> - Start in the final weeks to prepare</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-16 bg-chiranjeeva-cream/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">What Mothers Say</h2>
            <p className="max-w-2xl mx-auto text-gray-700">
              Real experiences from women who have used our products
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-chiranjeeva-green/20 flex items-center justify-center text-chiranjeeva-green font-medium">
                  PS
                </div>
                <div className="ml-3">
                  <h4 className="font-medium">Priya S.</h4>
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-3 h-3 fill-chiranjeeva-gold text-chiranjeeva-gold" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "The Pregnancy Care Kit was a lifesaver during my difficult first trimester. The morning sickness tea worked when nothing else would, and I love that everything is natural and safe."
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-chiranjeeva-green/20 flex items-center justify-center text-chiranjeeva-green font-medium">
                  MK
                </div>
                <div className="ml-3">
                  <h4 className="font-medium">Meera K.</h4>
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-3 h-3 fill-chiranjeeva-gold text-chiranjeeva-gold" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "I used the Stretch Mark Prevention Oil throughout my pregnancy, and despite carrying twins, I barely have any stretch marks. It smells divine and absorbs quickly. Highly recommend!"
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-chiranjeeva-green/20 flex items-center justify-center text-chiranjeeva-green font-medium">
                  AR
                </div>
                <div className="ml-3">
                  <h4 className="font-medium">Anjali R.</h4>
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-3 h-3 fill-chiranjeeva-gold text-chiranjeeva-gold" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "The Postnatal Recovery Kit made such a difference in my healing journey. The herbal bath was so soothing, and the recovery oil helped my C-section scar heal beautifully."
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </>
  );
};

export default WomenCare;
