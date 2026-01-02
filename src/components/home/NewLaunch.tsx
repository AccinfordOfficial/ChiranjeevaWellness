
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const NewLaunch = () => {
  const newProducts = [
    {
      id: 1,
      name: 'Baby Dry Sheets',
      description: 'Super absorbent and super soft baby care sheets that keep your baby dry and comfortable all night long.',
      image: '../../../public/lovable-uploads/Banners/1.png',
      features: [
        'Super absorbent micro fabric top layer',
        'Capable of absorbing 8x its weight in liquid',
        'Soft, gentle, and comfortable for baby\'s skin'
      ]
    },
    {
      id: 2,
      name: 'Baby Cotton Fabric',
      description: 'Premium quality cotton fabrics for baby\'s delicate skin, ensuring maximum comfort and breathability.',
      image: '../../../public/lovable-uploads/Banners/2.png',
      features: [
        'Made with 100% organic cotton',
        'Hypoallergenic and safe for sensitive skin',
        'Available in various cute designs and colors'
      ]
    },
    {
      id: 3,
      name: 'Baby Care Kit',
      description: 'Complete care kit containing essential items for newborn babies. The perfect gift for new parents.',
      image: '../../../public/lovable-uploads/Banners/3.png',
      features: [
        'Contains baby wipes, lotions, and essential care items',
        'Compact storage box included',
        'Dermatologically tested products'
      ]
    }
  ];
  
  return (
    <section className="py-20 bg-chiranjeeva-green-dark text-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-playfair font-medium mb-4">New Launch: Our Products</h2>
          <div className="w-24 h-1 bg-chiranjeeva-gold mx-auto"></div>
        </div>
        
        <Carousel className="w-full">
          <CarouselContent>
            {newProducts.map((product) => (
              <CarouselItem key={product.id}>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Left column - Image */}
                  <div>
                    <div className="relative">
                      <div className="absolute -top-5 -left-5 bg-chiranjeeva-gold text-chiranjeeva-brown py-1 px-4 rounded-full font-medium">
                        New
                      </div>
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="rounded-lg shadow-lg w-full object-cover" 
                      />
                    </div>
                  </div>
                  
                  {/* Right column - Content */}
                  <div>
                    <span className="bg-chiranjeeva-gold/20 text-chiranjeeva-gold py-1 px-3 rounded-full text-sm font-medium mb-4 inline-block">
                      Just Launched
                    </span>
                    <h3 className="text-2xl md:text-3xl font-playfair mb-4">
                      {product.name}
                    </h3>
                    <p className="text-white/80 mb-6">
                      {product.description}
                    </p>
                    
                    <div className="space-y-4 mb-8">
                      {product.features.map((feature, index) => (
                        <div key={index} className="flex items-start">
                          <div className="bg-chiranjeeva-gold/20 p-1.5 rounded-full mr-3 mt-0.5">
                            <ArrowRight size={16} className="text-chiranjeeva-gold" />
                          </div>
                          <p className="text-white/70">{feature}</p>
                        </div>
                      ))}
                    </div>
                    
                    <div>
                      <a href="/products#new-launch" className="bg-chiranjeeva-gold text-chiranjeeva-brown hover:bg-white px-6 py-2.5 rounded-md transition-colors duration-300 font-medium inline-flex items-center">
                        Learn More
                        <ArrowRight size={18} className="ml-2" />
                      </a>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center mt-10 space-x-4">
            <CarouselPrevious className="static translate-y-0 bg-white/20 text-white hover:bg-white hover:text-chiranjeeva-green-dark" />
            <CarouselNext className="static translate-y-0 bg-white/20 text-white hover:bg-white hover:text-chiranjeeva-green-dark" />
          </div>
        </Carousel>
      </div>
    </section>
  );
};

export default NewLaunch;
