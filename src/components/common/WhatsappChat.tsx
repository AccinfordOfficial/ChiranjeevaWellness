
import React, { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';

const WhatsappChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const phoneNumber = '919885211590'; // Format without + for WhatsApp API

  const openWhatsapp = () => {
    const message = encodeURIComponent("Hello! I'd like to know more about Chiranjeeva Wellness products.");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="bg-white rounded-lg shadow-lg p-4 mb-4 w-[300px] animate-fade-in">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center">
              <div className="bg-green-500 rounded-full p-2 mr-2">
                <MessageSquare size={20} className="text-white" />
              </div>
              <h3 className="font-medium">Chat with us</h3>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-gray-500 hover:text-gray-800"
            >
              <X size={20} />
            </button>
          </div>
          
          <p className="text-gray-600 text-sm mb-4">
            Hello! How can we help you today? Chat with us on WhatsApp for quick assistance.
          </p>
          
          <button 
            onClick={openWhatsapp}
            className="bg-green-500 hover:bg-green-600 text-white w-full py-2 rounded-md flex items-center justify-center"
          >
            <MessageSquare size={18} className="mr-2" />
            Start Chat
          </button>
        </div>
      )}
      
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-green-500 hover:bg-green-600 text-white rounded-full p-3 shadow-lg transition-all duration-300"
        aria-label="WhatsApp Chat"
      >
        <MessageSquare size={24} />
      </button>
    </div>
  );
};

export default WhatsappChat;
