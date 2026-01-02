
import React, { useState } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogTrigger,
  DialogClose
} from "@/components/ui/dialog";
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem,
  CarouselNext,
  CarouselPrevious 
} from "@/components/ui/carousel";
import { X } from 'lucide-react';

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
}

const ImageGallery = () => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  
  const galleryImages: GalleryImage[] = [
    {
      id: 1,
      src: "../../../public/lovable-uploads/Banners/2.png",
      alt: "Baby Dry Sheets"
    },
    {
      id: 2,
      src: "../../../public/lovable-uploads/Banners/3.png",
      alt: "Baby Cotton Cloth"
    },
    {
      id: 3,
      src: "../../../public/lovable-uploads/Banners/4.png",
      alt: "Baby Care Kit"
    },
    {
      id: 4,
      src: "../../../public/lovable-uploads/Banners/5.png",
      alt: "Wellness Products"
    },
    {
      id: 5,
      src: "../../../public/lovable-uploads/Banners/6.png",
      alt: "Baby Massage Oil"
    },
    {
      id: 6,
      src: "../../../public/lovable-uploads/Banners/7.png",
      alt: "Baby Bath & Shampoo"
    },
    {
      id: 7,
      src: "../../../public/lovable-uploads/Banners/8.png",
      alt: "Baby Talcum Powder"
    },
    {
      id: 8,
      src: "../../../public/lovable-uploads/Banners/9.png",
      alt: "Baby Diaper Rash Cream"
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <Dialog key={image.id}>
              <DialogTrigger asChild>
                <div 
                  className="relative aspect-square overflow-hidden rounded-md cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setActiveImageIndex(index)}
                >
                  <img 
                    src={image.src} 
                    alt={image.alt} 
                    className="w-full h-full object-cover transition-transform hover:scale-110 duration-500"
                  />
                </div>
              </DialogTrigger>
              <DialogContent className="sm:max-w-4xl bg-black border-none p-0">
                <DialogClose className="absolute right-4 top-4 z-50 rounded-full bg-white/20 p-2 text-white hover:bg-white/50 transition-colors">
                  <X size={20} />
                </DialogClose>
                
                <Carousel className="w-full">
                  <CarouselContent>
                    {galleryImages.map((galleryImage) => (
                      <CarouselItem key={galleryImage.id} className="flex items-center justify-center h-[80vh]">
                        <img 
                          src={galleryImage.src} 
                          alt={galleryImage.alt} 
                          className="max-h-full max-w-full object-contain"
                        />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
                    <CarouselPrevious className="static translate-y-0 bg-white/20 text-white hover:bg-white hover:text-black" />
                    <CarouselNext className="static translate-y-0 bg-white/20 text-white hover:bg-white hover:text-black" />
                  </div>
                </Carousel>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageGallery;
