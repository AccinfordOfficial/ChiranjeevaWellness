
import React, { useState, useEffect } from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { sendEmail } from '@/utils/emailService';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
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
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validate()) {
      setIsSubmitting(true);
      
      try {
        const success = await sendEmail(formData);
        
        if (success) {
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
        } else {
          toast({
            title: "Submission Failed",
            description: "There was an error sending your message. Please try again later.",
            variant: "destructive",
          });
        }
      } catch (error) {
        toast({
          title: "Submission Failed",
          description: "There was an error sending your message. Please try again later.",
          variant: "destructive",
        });
      } finally {
        setIsSubmitting(false);
      }
    }
  };
  
  useEffect(() => {
    // Scroll to top on page load
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-chiranjeeva-green-dark py-20 text-white">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-playfair mb-4">Contact Us</h1>
          <p className="max-w-2xl mx-auto text-lg text-white/80">
            Have questions or want to learn more? Reach out to our team for assistance.
          </p>
        </div>
      </div>
      
      {/* Contact Content */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
            {/* Contact Information */}
            <div>
              <h2 className="section-title">Get in Touch</h2>
              <p className="text-gray-700 mb-8">
                We'd love to hear from you. Please feel free to reach out to us using any of the methods below, 
                or fill out the contact form and we'll get back to you as soon as possible.
              </p>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-start">
                  <div className="bg-chiranjeeva-cream p-3 rounded-full mr-4">
                    <MapPin className="text-chiranjeeva-green h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg text-chiranjeeva-green-dark mb-1">Our Location</h3>
                    <p className="text-gray-700">
                      123 Wellness Street, Jayanagar<br />
                      Bangalore - 560041, Karnataka, India
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-chiranjeeva-cream p-3 rounded-full mr-4">
                    <Mail className="text-chiranjeeva-green h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg text-chiranjeeva-green-dark mb-1">Email Us</h3>
                    <p className="text-gray-700">
                      info@chiranjeevacare.com<br />
                      support@chiranjeevacare.com
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-chiranjeeva-cream p-3 rounded-full mr-4">
                    <Phone className="text-chiranjeeva-green h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg text-chiranjeeva-green-dark mb-1">Call Us</h3>
                    <p className="text-gray-700">
                      +91 98765 43210<br />
                      +91 98765 43211
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Google Maps Embed */}
              <div className="rounded-lg overflow-hidden h-[300px] shadow-md">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3808.3778206314573!2d78.55188707468218!3d17.3455434040103!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99baadab7055%3A0xacbdc355fc4609c4!2s24efiling%20Tax%20services!5e0!3m2!1sen!2sin!4v1744182737253!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Chiranjeeva Wellness Location"
                ></iframe>
              </div>
            </div>
            
            {/* Contact Form */}
            <div>
              <div className="bg-chiranjeeva-cream p-6 md:p-8 rounded-lg shadow-sm">
                <h2 className="text-2xl font-playfair text-chiranjeeva-green-dark mb-6">Send Us a Message</h2>
                
                <form onSubmit={handleSubmit} className="space-y-4">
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
                  
                  <div className="space-y-2">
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
                  
                  <button 
                    type="submit" 
                    className="btn-primary w-full mt-2"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Business Hours Section */}
      <section className="py-12 bg-chiranjeeva-cream">
        <div className="container-custom">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-playfair text-chiranjeeva-green-dark">Business Hours</h2>
            <div className="w-24 h-1 bg-chiranjeeva-gold mx-auto mt-2"></div>
          </div>
          
          <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-md shadow-sm">
              <h3 className="font-medium mb-2 text-chiranjeeva-green">Retail Store</h3>
              <ul className="space-y-1">
                <li className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 7:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span>
                  <span>10:00 AM - 6:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-4 rounded-md shadow-sm">
              <h3 className="font-medium mb-2 text-chiranjeeva-green">Consultation Hours</h3>
              <ul className="space-y-1">
                <li className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>10:00 AM - 5:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span>
                  <span>By Appointment</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </>
  );
};

export default Contact;
