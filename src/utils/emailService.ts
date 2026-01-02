
import emailjs from '@emailjs/browser';

// Replace these with your actual EmailJS service credentials
const SERVICE_ID = 'service_chiranjeeva';
const TEMPLATE_ID = 'template_chiranjeeva';
const PUBLIC_KEY = 'your_public_key';

interface EmailData {
  name: string;
  email: string;
  phone?: string;
  mobile?: string;
  service?: string;
  message?: string;
}

export const sendEmail = async (data: EmailData): Promise<boolean> => {
  try {
    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        from_name: data.name,
        from_email: data.email,
        phone: data.phone || data.mobile || '',
        service: data.service || '',
        message: data.message || '',
      },
      PUBLIC_KEY
    );
    
    console.log('Email sent successfully:', response);
    return true;
  } catch (error) {
    console.error('Email sending failed:', error);
    return false;
  }
};

// Initialize EmailJS
export const initEmailJS = () => {
  emailjs.init(PUBLIC_KEY);
};
