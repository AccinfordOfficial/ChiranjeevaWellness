
import React from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";

const BabyProductsCarousel = () => {
  const offerBanners = [
    {
      id: 1,
      title: "Special Offer: Baby Care Kit",
      description: "Get 25% off on complete baby care kits. Limited time offer!",
      bgColor: "bg-pink-100",
      textColor: "text-pink-800",
      buttonColor: "bg-pink-600",
      image: "../../../public/lovable-uploads/OFFERS/Baby_girls.png"
    },
    {
      id: 2,
      title: "New Arrival: Baby Diapers",
      description: "Ultra-absorbent, skin-friendly diapers for your little one.",
      bgColor: "bg-blue-100",
      textColor: "text-blue-800",
      buttonColor: "bg-blue-600",
      image: "../../../public/lovable-uploads/OFFERS/Baby_girls2.png"
    },
    {
      id: 3,
      title: "Bestseller: Baby Oil Pack",
      description: "Buy 2 Get 1 Free on our premium Ayurvedic baby oils.",
      bgColor: "bg-green-100",
      textColor: "text-green-800",
      buttonColor: "bg-green-600", 
      image: "../../../public/lovable-uploads/OFFERS/Baby_girls3.png"
    }
  ];

  return (
    <section className="py-12 bg-chiranjeeva-cream">
      <div className="container-custom">
        <div className="mb-10">
          <h2 className="section-title mx-auto">Special Offers</h2>
          <p className="text-gray-700 max-w-2xl mx-auto text-center">
            Discover our exclusive deals on premium baby wellness products
          </p>
        </div>
        
        <Carousel className="w-full">
          <CarouselContent>
            {offerBanners.map((banner) => (
              <CarouselItem key={banner.id}>
                <div className="bgf6fce7 rounded-lg shadow-lg overflow-hidden">
                  <div className="grid md:grid-cols-1 gap-4 p-6">
                    <div className="flex flex-col justify-center">
                      <span className="bg-white/60 text-chiranjeeva-green-dark px-3 py-1 rounded-full text-sm font-semibold inline-block mb-4 w-fit">Limited Time</span>
                      <h3 className="text-2xl md:text-3xl text-chiranjeeva-green-dark font-bold mb-4">
                        {banner.title}
                      </h3>
                     
                    </div>
                    <div className="flex items-center justify-center">
                      <img 
                        src={banner.image} 
                        alt={banner.title} 
                        className="max-h-64 rounded-lg shadow-md object-cover" 
                      />
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center mt-8 space-x-4">
            <CarouselPrevious className="static translate-y-0 bg-chiranjeeva-green text-white border-none hover:bg-chiranjeeva-green-dark" />
            <CarouselNext className="static translate-y-0 bg-chiranjeeva-green text-white border-none hover:bg-chiranjeeva-green-dark" />
          </div>
        </Carousel>
      </div>
    </section>
  );
};

export default BabyProductsCarousel;
