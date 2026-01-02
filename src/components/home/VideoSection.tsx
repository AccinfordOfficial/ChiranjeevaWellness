
import React from 'react';
import { Play, ExternalLink } from 'lucide-react';

const VideoSection = () => {
  // YouTube video URL
  const videoUrl = "https://www.youtube.com/watch?v=ysz5S6PUM-U";
  
  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="section-title mx-auto">Watch Our Story</h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Learn about our commitment to providing natural wellness solutions 
            for mothers and babies through traditional practices.
          </p>
        </div>
        
        <div className="relative max-w-4xl mx-auto rounded-xl overflow-hidden shadow-xl" data-aos="zoom-in">
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center z-10">
            <a 
              href={videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-chiranjeeva-green text-white w-16 h-16 rounded-full flex items-center justify-center transition-transform hover:scale-110 group"
              aria-label="Watch our story on YouTube"
            >
              <Play size={36} fill="white" />
              <span className="absolute bottom-[-40px] bg-white text-gray-800 px-3 py-1 rounded text-sm shadow opacity-0 group-hover:opacity-100 transition-opacity">
                Watch on <ExternalLink className="inline h-3 w-3 ml-1" /> YouTube
              </span>
            </a>
          </div>
          
          <div className="aspect-w-16 aspect-h-9 cursor-pointer">
            <img 
              src="/lovable-uploads/photo-1472396961693-142e6e269027"
              alt="Chiranjeeva Wellness video thumbnail" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
