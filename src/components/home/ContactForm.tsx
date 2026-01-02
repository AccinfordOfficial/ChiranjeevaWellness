
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

const ContactForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const services = [
    'Baby Care Services',
    'Pregnancy Care',
    'Post-birth Care',
    'Medication Consultation',
    'Product Information',
    'Others'
  ];
  
  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9]{10}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    
    // Service validation
    if (!formData.service) {
      newErrors.service = 'Please select a service';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validate()) {
      // Here you would typically send the data to your server
      console.log('Form data submitted:', formData);
      
      toast({
        title: "Message Sent",
        description: "Thank you for contacting us. We'll get back to you soon!",
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
      });
    }
  };
  
  return (
    <section className="relative">
      {/* Banner Image */}
      <div className="h-64 md:h-100 bg-cover bg-center relative" style={{ backgroundImage: `url('../../../public/lovable-uploads/Banners/child_banner.png')`, backgroundRepeat: 'no-repeat' }}>
        <div className="absolute inset-0 bg-chiranjeeva-green/70"></div>
        <div className="relative container-custom h-full flex items-center justify-end z-10">
          <h2 className="text-3xl md:text-4xl mx-4 text-white font-playfair text-right" data-aos="fade-up">
            Get in Touch With Us
          </h2>

          <button className="btn-success">Enquire Now</button>
        </div>
      </div>
      
      {/* Form Section */}
      <div className="py-20 bg-chiranjeeva-cream" style={{ backgroundImage: `url('../../../public/lovable-uploads/Banners/form_banner.png')`, backgroundRepeat: 'no-repeat' }}>
        <div className="container-custom">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="section-title mx-auto">Contact Us</h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Have questions or need assistance? Fill out the form below and our team will 
              get back to you as soon as possible.
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto" data-aos="fade-up" data-aos-delay="100">
            <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-lg shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium block">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={`w-full p-2.5 border rounded-md outline-none focus:ring-1 ${
                      errors.name ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-chiranjeeva-green focus:border-chiranjeeva-green'
                    }`}
                  />
                  {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium block">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={`w-full p-2.5 border rounded-md outline-none focus:ring-1 ${
                      errors.email ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-chiranjeeva-green focus:border-chiranjeeva-green'
                    }`}
                  />
                  {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium block">Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className={`w-full p-2.5 border rounded-md outline-none focus:ring-1 ${
                      errors.phone ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-chiranjeeva-green focus:border-chiranjeeva-green'
                    }`}
                  />
                  {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium block">Service Required</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={`w-full p-2.5 border rounded-md outline-none focus:ring-1 ${
                      errors.service ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-chiranjeeva-green focus:border-chiranjeeva-green'
                    } bg-white`}
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service} value={service}>{service}</option>
                    ))}
                  </select>
                  {errors.service && <p className="text-xs text-red-500">{errors.service}</p>}
                </div>
                
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium block">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                    rows={4}
                    className="w-full p-2.5 border border-gray-300 rounded-md outline-none focus:ring-1 focus:ring-chiranjeeva-green focus:border-chiranjeeva-green"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <button 
                    type="submit" 
                    className="btn-success w-full"
                  >
                    Send Message
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
