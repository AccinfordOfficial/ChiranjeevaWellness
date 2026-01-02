
import React from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from "@/components/ui/carousel";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      title: 'New Mother',
      image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200&auto=format&fit=crop',
      text: 'The products from Chiranjeeva Wellness have been a blessing for me and my newborn. The massage oil has made our bonding time special, and I\'ve noticed significant improvement in my baby\'s skin.',
      rating: 5
    },
    {
      id: 2,
      name: 'Ananya Patel',
      title: 'Mother of Twins',
      image: 'https://images.unsplash.com/photo-1569913486515-b74bf7751574?q=80&w=200&auto=format&fit=crop',
      text: 'As a mother of twins, I need products that are effective and time-saving. The diaper rash cream works wonders overnight, and the bath products make bath time a joy for all of us.',
      rating: 5
    },
    {
      id: 3,
      name: 'Dr. Nisha Reddy',
      title: 'Pediatrician',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=200&auto=format&fit=crop',
      text: 'I recommend Chiranjeeva Wellness products to the mothers of my patients. The natural ingredients align with traditional wisdom, and I\'ve seen positive results in babies with sensitive skin.',
      rating: 4
    },
    {
      id: 4,
      name: 'Rahul Verma',
      title: 'First-time Father',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
      text: 'My wife and I were clueless as new parents, but Chiranjeeva\'s complete baby care kit gave us everything we needed. The products are gentle yet effective, and the customer support is outstanding.',
      rating: 5
    }
  ];
  
  const renderRatingStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Star 
          key={`star-${i}`} 
          className={`w-4 h-4 ${i < rating ? 'fill-chiranjeeva-gold text-chiranjeeva-gold' : 'text-gray-300'}`} 
        />
      );
    }
    return stars;
  };
  
  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Read testimonials from mothers, healthcare professionals, and caregivers who 
            have experienced the benefits of Chiranjeeva Wellness products.
          </p>
        </div>
        
        <Carousel className="w-full">
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3 pl-6">
                <div className="bg-chiranjeeva-cream p-6 rounded-lg shadow-sm h-full flex flex-col">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <div>
                      <h4 className="font-medium text-chiranjeeva-green-dark">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.title}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-4 flex-grow">"{testimonial.text}"</p>
                  
                  <div className="flex items-center">
                    {renderRatingStars(testimonial.rating)}
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center mt-8 space-x-4">
            <CarouselPrevious className="static translate-y-0 border-chiranjeeva-green text-chiranjeeva-green hover:bg-chiranjeeva-green hover:text-white" />
            <CarouselNext className="static translate-y-0 border-chiranjeeva-green text-chiranjeeva-green hover:bg-chiranjeeva-green hover:text-white" />
          </div>
        </Carousel>
      </div>
    </section>
  );
};

export default Testimonials;
