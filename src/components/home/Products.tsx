
import React from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from "@/components/ui/carousel";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from 'react-router-dom';

const Products = () => {
  const products = [
    {
      id: 1,
      name: 'Baby Massage Oil',
      description: 'Enriched with sesame and coconut oils to nourish baby\'s delicate skin.',
      price: '₹349',
      image: '../../../public/lovable-uploads/Banners/2.png'
    },
    {
      id: 2,
      name: 'Baby Bath & Shampoo',
      description: 'Gentle, tear-free formula with chamomile and aloe vera to cleanse and soothe.',
      price: '₹299',
      image: '../../../public/lovable-uploads/Banners/3.png'
    },
    {
      id: 3,
      name: 'Baby Talcum Powder',
      description: 'Made with natural clay minerals to absorb moisture and prevent diaper rash.',
      price: '₹199',
      image: '../../../public/lovable-uploads/Banners/4.png'
    },
    {
      id: 4,
      name: 'Baby Diaper Rash Cream',
      description: 'Protective barrier cream with zinc oxide and calendula to soothe irritated skin.',
      price: '₹249',
      image: '../../../public/lovable-uploads/Banners/5.png'
    },
    {
      id: 5,
      name: 'Baby Dry Sheets',
      description: 'Super absorbent and super soft baby care sheets that keep your baby dry and comfortable.',
      price: '₹399',
      image: '../../../public/lovable-uploads/Banners/6.png'
    },
    {
      id: 6,
      name: 'Baby Cotton Cloth',
      description: 'Soft, breathable, and gentle cotton fabrics specially designed for baby\'s sensitive skin.',
      price: '₹449',
      image: '../../../public/lovable-uploads/OFFERS/7.png'
    },
    {
      id: 7,
      name: 'Baby Honey Nipple',
      description: 'Specially designed nipple with honey extract to soothe and comfort babies.',
      price: '₹179',
      image: '../../../public/lovable-uploads/OFFERS/8.png'
    },
    {
      id: 8,
      name: 'Baby Wipes',
      description: 'Gentle, alcohol-free wipes that are perfect for sensitive skin and everyday use.',
      price: '₹149',
      image: '../../../public/lovable-uploads/OFFERS/9.png'
    },
    {
      id: 9,
      name: 'Baby Wipes',
      description: 'Gentle, alcohol-free wipes that are perfect for sensitive skin and everyday use.',
      price: '₹149',
      image: '../../../public/lovable-uploads/OFFERS/10.png'
    }
  ];
  
  return (
    <section className="py-20 bg-chiranjeeva-cream">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title mx-auto">Our Products</h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Discover our range of natural, Ayurvedic-inspired products specifically 
            formulated for the care and wellness of babies and mothers.
          </p>
        </div>
        
        <Carousel className="w-full">
          <CarouselContent>
            <CarouselItem className="basis-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.slice(0, 4).map((product) => (
                  <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-[300px] object-cover"
                      />
                    </div>
                    <CardHeader className="p-4">
                      <CardTitle className="text-lg font-medium">{product.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <p className="text-gray-600 text-sm line-clamp-2">{product.description}</p>
                      {/* <p className="text-chiranjeeva-green-dark font-semibold mt-2">{product.price}</p> */}
                    </CardContent>
                    <CardFooter className="p-4 pt-0">
                      <Link 
                        to={`/products/baby-care`} 
                        className="text-chiranjeeva-green hover:text-chiranjeeva-green-dark flex items-center text-sm"
                      >
                        View Details <ArrowRight size={14} className="ml-1" />
                      </Link>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </CarouselItem>
            
            <CarouselItem className="basis-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.slice(4, 8).map((product) => (
                  <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-[300px] object-cover"
                      />
                    </div>
                    <CardHeader className="p-4">
                      <CardTitle className="text-lg font-medium">{product.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <p className="text-gray-600 text-sm line-clamp-2">{product.description}</p>
                      {/* <p className="text-chiranjeeva-green-dark font-semibold mt-2">{product.price}</p> */}
                    </CardContent>
                    <CardFooter className="p-4 pt-0">
                      <Link 
                        to={`/products/baby-care`} 
                        className="text-chiranjeeva-green hover:text-chiranjeeva-green-dark flex items-center text-sm"
                      >
                        View Details <ArrowRight size={14} className="ml-1" />
                      </Link>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </CarouselItem>
          </CarouselContent>
          
          <div className="flex justify-center mt-8 space-x-4">
            <CarouselPrevious className="static translate-y-0 bg-chiranjeeva-green text-white border-none hover:bg-chiranjeeva-green-dark" />
            <CarouselNext className="static translate-y-0 bg-chiranjeeva-green text-white border-none hover:bg-chiranjeeva-green-dark" />
          </div>
        </Carousel>
        
        <div className="mt-10 text-center">
          <Link 
            to="/products/baby-care" 
            className="btn-primary"
          >
            View More Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;
