
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Facebook, Instagram, Twitter, Linkedin, Youtube, ChevronDown, Menu, X, PhoneCall } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import EnquiryForm from '../common/EnquiryForm';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    // Baby Care Products is now handled as a mega menu
    { name: 'Gallery', path: '/gallery' },
    { name: 'Newly Launched Products', path: '/new-launches' },
    { name: 'Contact Us', path: '/contact' },
  ];
  
  const babyProductsList = [
    { 
      name: 'Baby Massage Oil', 
      path: '/products/baby-care/massage-oil',
      description: 'Enriched with sesame and coconut oils',
      image: 'https://images.unsplash.com/photo-1607614266800-85dba1b4932a?q=80&w=500&auto=format&fit=crop'
    },
    { 
      name: 'Baby Bath & Shampoo', 
      path: '/products/baby-care/bath-shampoo',
      description: 'Gentle, tear-free formula with chamomile',
      image: 'https://images.unsplash.com/photo-1594918195010-869d39c198e9?q=80&w=500&auto=format&fit=crop'
    },
    { 
      name: 'Baby Talcum Powder', 
      path: '/products/baby-care/talcum-powder',
      description: 'Made with natural clay minerals',
      image: 'https://images.unsplash.com/photo-1549298222-1c31e8915347?q=80&w=500&auto=format&fit=crop'
    },
    { 
      name: 'Baby Diaper Rash Cream', 
      path: '/products/baby-care/diaper-rash-cream',
      description: 'Protective barrier cream with zinc oxide',
      image: 'https://images.unsplash.com/photo-1629762247525-94512244f5ef?q=80&w=500&auto=format&fit=crop'
    },
    { 
      name: 'Baby Dry Sheets', 
      path: '/products/baby-care/dry-sheets',
      description: 'Super absorbent and super soft',
      image: '/lovable-uploads/a2f153ff-d323-4e44-a11a-3dddb4d12628.png'
    },
    { 
      name: 'Baby Cotton Cloth', 
      path: '/products/baby-care/cotton-cloth',
      description: 'Soft, breathable cotton fabrics',
      image: '/lovable-uploads/0f19c406-6c08-4715-b290-3eafc9a6a49b.png'
    },
    { 
      name: 'Baby Honey Nipple', 
      path: '/products/baby-care/honey-nipple',
      description: 'With soothing honey extract',
      image: '/lovable-uploads/a900b056-d02e-443f-b675-d8cbd693cde5.png'
    },
    { 
      name: 'Baby Wipes', 
      path: '/products/baby-care/wipes',
      description: 'Gentle, alcohol-free wipes',
      image: '/lovable-uploads/a387cdab-da57-42d5-adb6-3a7602fbe148.png'
    },
    { 
      name: 'Baby Socks', 
      path: '/products/baby-care/socks',
      description: 'Comfortable cotton socks for babies',
      image: '/lovable-uploads/a2f153ff-d323-4e44-a11a-3dddb4d12628.png'
    },
    { 
      name: 'Baby Powder Puff', 
      path: '/products/baby-care/powder-puff',
      description: 'Soft application puff for talcum powder',
      image: '/lovable-uploads/0f19c406-6c08-4715-b290-3eafc9a6a49b.png'
    },
  ];
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="bg-chiranjeeva-green-dark text-white py-2 skyblue00adef">
        <div className="container-custom flex justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-sm">
              <PhoneCall size={14} className="mr-1" />
              <span>+91 98852 11590</span>
            </div>
            <div className="hidden md:flex items-center text-sm">
              <Mail size={14} className="mr-1" />
              <span>support@chiranjeevawellness.com</span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <a href="https://facebook.com" className="hover:text-chiranjeeva-gold transition-colors" aria-label="Facebook">
              <Facebook size={16} />
            </a>
            <a href="https://instagram.com" className="hover:text-chiranjeeva-gold transition-colors" aria-label="Instagram">
              <Instagram size={16} />
            </a>
            <a href="https://twitter.com" className="hover:text-chiranjeeva-gold transition-colors" aria-label="Twitter">
              <Twitter size={16} />
            </a>
            <a href="https://linkedin.com" className="hover:text-chiranjeeva-gold transition-colors" aria-label="LinkedIn">
              <Linkedin size={16} />
            </a>
            <a href="https://youtube.com" className="hover:text-chiranjeeva-gold transition-colors" aria-label="YouTube">
              <Youtube size={16} />
            </a>
          </div>
        </div>
      </div>
      
      {/* Main Navbar - Updated to fixed position when scrolled */}
      <div className={`bg-white py-3 ${isScrolled ? 'fixed top-0 left-0 right-0 shadow-md z-40 transition-all duration-300' : ''}`}>
        <div className="container-custom">
          <div className="flex items-center justify-between">
            {/* Updated Logo */}
            <Link to="/" className="flex items-center">
              <img 
                src="/lovable-uploads/8e678745-3fcc-4af9-8931-623a06f50f0f.png" 
                alt="Chiranjeeva Wellness Logo" 
                className="h-12 md:h-20" 
              />
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center justify-center">
              <ul className="flex space-x-8 items-center">
                {/* Home link */}
                <li>
                  <Link 
                    to="/"
                    className="text-gray-800 hover:text-chiranjeeva-green font-medium transition-colors duration-300"
                  >
                    Home
                  </Link>
                </li>
                
                {/* About Us link */}
                <li>
                  <Link 
                    to="/about"
                    className="text-gray-800 hover:text-chiranjeeva-green font-medium transition-colors duration-300"
                  >
                    About Us
                  </Link>
                </li>
                
                {/* Baby Care Products Mega Menu - Changed from Baby Products */}
                <li>
                  <div className="group relative">
                    <button className="bg-transparent hover:bg-transparent hover:text-chiranjeeva-green text-gray-800 font-medium flex items-center">
                      Baby Care Products
                      <ChevronDown className="ml-1 w-4 h-4" />
                    </button>
                    <div className="absolute left-0 mt-2 w-[800px] bg-white shadow-xl rounded-md p-6 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-200 z-50">
                      <div className="grid grid-cols-3 gap-4">
                        {babyProductsList.slice(0, 10).map((product) => (
                          <Link
                            key={product.name}
                            to={product.path}
                            className="flex items-start p-3 rounded-lg hover:bg-gray-100 transition-colors"
                          >
                            <div className="w-16 h-16 rounded overflow-hidden mr-4 flex-shrink-0">
                              <img 
                                src={product.image} 
                                alt={product.name} 
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div>
                              <h3 className="text-base font-medium text-gray-900">{product.name}</h3>
                              <p className="text-sm text-gray-500">{product.description}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <div className="col-span-3 mt-4 border-t pt-4">
                        <Link to="/products/baby-care" className="text-chiranjeeva-green font-medium text-sm flex items-center">
                          View All Baby Care Products <ChevronDown className="ml-1 w-4 h-4 rotate-[-90deg]" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
                
                {/* Gallery link */}
                <li>
                  <Link 
                    to="/gallery"
                    className="text-gray-800 hover:text-chiranjeeva-green font-medium transition-colors duration-300"
                  >
                    Gallery
                  </Link>
                </li>
                
                {/* Newly Launched Products link */}
                <li>
                  <Link 
                    to="/new-launches"
                    className="text-gray-800 hover:text-chiranjeeva-green font-medium transition-colors duration-300"
                  >
                    Newly Launched Products
                  </Link>
                </li>
                
                {/* Contact Us link */}
                <li>
                  <Link 
                    to="/contact"
                    className="text-gray-800 hover:text-chiranjeeva-green font-medium transition-colors duration-300"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </nav>
            
            {/* Enquiry Button */}
            <div className="hidden lg:block">
              <Sheet>
                <SheetTrigger asChild>
                  <button className="btn-primary">Enquire Now</button>
                </SheetTrigger>
                <SheetContent className="w-full max-w-md overflow-y-auto">
                  <EnquiryForm />
                </SheetContent>
              </Sheet>
            </div>
            
            {/* Mobile Navigation Trigger */}
            <div className="lg:hidden flex items-center space-x-4">
              <Sheet>
                <SheetTrigger asChild>
                  <button className="btn-primary py-1.5 px-4 text-sm">Enquire</button>
                </SheetTrigger>
                <SheetContent className="w-full max-w-md overflow-y-auto">
                  <EnquiryForm />
                </SheetContent>
              </Sheet>
              
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-800"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 absolute w-full z-30">
          <nav className="container-custom py-4">
            <ul className="space-y-3">
              <li className="border-b border-gray-100 pb-2">
                <Link 
                  to="/"
                  className="text-gray-800 hover:text-chiranjeeva-green block transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
              </li>
              <li className="border-b border-gray-100 pb-2">
                <Link 
                  to="/about"
                  className="text-gray-800 hover:text-chiranjeeva-green block transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  About Us
                </Link>
              </li>
              
              {/* Baby Care Products submenu for mobile */}
              <li className="border-b border-gray-100 pb-2">
                <div 
                  className="flex justify-between items-center cursor-pointer text-gray-800 hover:text-chiranjeeva-green transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    const submenu = document.getElementById('mobile-products-submenu');
                    if (submenu) {
                      submenu.classList.toggle('hidden');
                    }
                  }}
                >
                  <span>Baby Care Products</span>
                  <ChevronDown size={16} />
                </div>
                <div id="mobile-products-submenu" className="hidden pl-4 mt-2 space-y-2">
                  {babyProductsList.slice(0, 10).map((product) => (
                    <Link 
                      key={product.name}
                      to={product.path}
                      className="text-gray-700 hover:text-chiranjeeva-green block py-1 text-sm"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {product.name}
                    </Link>
                  ))}
                </div>
              </li>
              
              <li className="border-b border-gray-100 pb-2">
                <Link 
                  to="/gallery"
                  className="text-gray-800 hover:text-chiranjeeva-green block transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Gallery
                </Link>
              </li>
              <li className="border-b border-gray-100 pb-2">
                <Link 
                  to="/new-launches"
                  className="text-gray-800 hover:text-chiranjeeva-green block transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Newly Launched Products
                </Link>
              </li>
              <li className="border-b border-gray-100 pb-2">
                <Link 
                  to="/contact"
                  className="text-gray-800 hover:text-chiranjeeva-green block transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
