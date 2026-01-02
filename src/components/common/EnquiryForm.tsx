
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { SheetClose } from '@/components/ui/sheet';
import { X } from 'lucide-react';
import { sendEmail } from '@/utils/emailService';

const EnquiryForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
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
    
    // Mobile validation
    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^[0-9]{10}$/.test(formData.mobile.trim())) {
      newErrors.mobile = 'Please enter a valid 10-digit mobile number';
    }
    
    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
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
            title: "Enquiry Submitted",
            description: "We'll get back to you as soon as possible!",
          });
          
          // Reset form
          setFormData({
            name: '',
            mobile: '',
            email: '',
            service: '',
            message: '',
          });
        } else {
          toast({
            title: "Submission Failed",
            description: "There was an error sending your enquiry. Please try again later.",
            variant: "destructive",
          });
        }
      } catch (error) {
        toast({
          title: "Submission Failed",
          description: "There was an error sending your enquiry. Please try again later.",
          variant: "destructive",
        });
      } finally {
        setIsSubmitting(false);
      }
    }
  };
  
  return (
    <div className="py-3">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-playfair text-chiranjeeva-green-dark">Send an Enquiry</h2>
        <SheetClose className="rounded-full w-8 h-8 flex items-center justify-center border hover:bg-gray-100 transition-colors">
          <X size={18} />
        </SheetClose>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="space-y-4">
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
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium block">Mobile Number</label>
            <input
              type="text"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="Enter 10-digit mobile number"
              className={`w-full p-2.5 border rounded-md outline-none focus:ring-1 ${
                errors.mobile ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-chiranjeeva-green focus:border-chiranjeeva-green'
              }`}
            />
            {errors.mobile && <p className="text-xs text-red-500 mt-1">{errors.mobile}</p>}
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
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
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
            {errors.service && <p className="text-xs text-red-500 mt-1">{errors.service}</p>}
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
            {isSubmitting ? 'Submitting...' : 'Submit Enquiry'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EnquiryForm;
