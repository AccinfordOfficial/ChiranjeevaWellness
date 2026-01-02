
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Facebook, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact Us', path: '/contact' },
  ];
  
  // Updated to match the navigation bar product links
  const productLinks = [
    { name: 'Baby Massage Oil', path: '/products/baby-care/massage-oil' },
    { name: 'Baby Bath & Shampoo', path: '/products/baby-care/bath-shampoo' },
    { name: 'Baby Talcum Powder', path: '/products/baby-care/talcum-powder' },
    { name: 'Baby Diaper Rash Cream', path: '/products/baby-care/diaper-rash-cream' },
    { name: 'Baby Dry Sheets', path: '/products/baby-care/dry-sheets' },
    { name: 'Baby Wipes', path: '/products/baby-care/wipes' },
    { name: 'FAQ\'s', path: '/faqs' },
  ];
  
  return (
   
      <footer className=" text-white pt-16 pb-6" style={{ backgroundImage: `url('../../../public/lovable-uploads/Banners/bg-footer.png')`, backgroundRepeat: 'no-repeat', backgroundSize:'contain' }}>
      {/* Overlay to ensure text is readable over background image */}
      <div className="absolute inset-0 first-letter:opacity-90"></div>
      
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Column 1 - Logo & Description */}
          <div>
            <Link to="/" className="inline-block mb-4">
              <img 
                src="/lovable-uploads/9c75c46d-1f60-4e18-ad81-7630e03afe4d.png" 
                alt="Chiranjeeva Wellness Logo" 
                className="h-20 mb-4" 
              />
            </Link>
            <p className="text-gray-300 mb-4">
              Dedicated to providing comprehensive wellness solutions for mothers and babies, 
              with a focus on traditional care practices combined with modern medical knowledge.
            </p>
            <div className="flex space-x-3 mt-4">
              <a href="https://facebook.com" className="bg-white/10 hover:bg-chiranjeeva-gold/80 p-2 rounded-full transition-colors" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="https://instagram.com" className="bg-white/10 hover:bg-chiranjeeva-gold/80 p-2 rounded-full transition-colors" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="https://twitter.com" className="bg-white/10 hover:bg-chiranjeeva-gold/80 p-2 rounded-full transition-colors" aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="https://linkedin.com" className="bg-white/10 hover:bg-chiranjeeva-gold/80 p-2 rounded-full transition-colors" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href="https://youtube.com" className="bg-white/10 hover:bg-chiranjeeva-gold/80 p-2 rounded-full transition-colors" aria-label="YouTube">
                <Youtube size={18} />
              </a>
            </div>
          </div>
          
          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="text-xl font-medium mb-4 text-chiranjeeva-gold">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-gray-300 hover:text-chiranjeeva-gold transition-colors block py-1"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Column 3 - Products */}
          <div>
            <h3 className="text-xl font-medium mb-4 text-chiranjeeva-gold">Our Products</h3>
            <ul className="space-y-2">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-gray-300 hover:text-chiranjeeva-gold transition-colors block py-1"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Column 4 - Contact Info */}
          <div>
            <h3 className="text-xl font-medium mb-4 text-chiranjeeva-gold">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin size={18} className="mr-2 mt-1 flex-shrink-0 text-chiranjeeva-gold" />
                <span className="text-gray-300">
                  #Plot No. 19, Road No. 2B, Chandrapuri Colony, LB Nagar, Hyderabad - 500074
                </span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-2 flex-shrink-0 text-chiranjeeva-gold" />
                <span className="text-gray-300">+91 98852 11590</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-2 flex-shrink-0 text-chiranjeeva-gold" />
                <span className="text-gray-300">support@chiranjeevawellness.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom row */}
        <div className="pt-6 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-2 md:mb-0">
              © {new Date().getFullYear()} Chiranjeeva Wellness. All rights reserved.
            </p>
            <div className="flex space-x-4">
              <Link to="/terms" className="text-gray-400 hover:text-chiranjeeva-gold text-sm transition-colors">
                Terms & Conditions
              </Link>
              <Link to="/privacy" className="text-gray-400 hover:text-chiranjeeva-gold text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link to="/faqs" className="text-gray-400 hover:text-chiranjeeva-gold text-sm transition-colors">
                FAQ's
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
