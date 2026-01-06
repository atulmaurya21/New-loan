import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheckIcon, 
  ClockIcon, 
  CurrencyDollarIcon,
  DocumentCheckIcon 
} from '@heroicons/react/24/outline';

interface WelcomeStepProps {
  onNext: () => void;
}

export default function WelcomeStep({ onNext }: WelcomeStepProps) {
  const features = [
    {
      icon: ShieldCheckIcon,
      title: 'Secure & Safe',
      description: 'Bank-grade security with 256-bit encryption'
    },
    {
      icon: ClockIcon,
      title: 'Quick Approval',
      description: 'Get approved in under 10 minutes'
    },
    {
      icon: CurrencyDollarIcon,
      title: 'Best Rates',
      description: 'Competitive interest rates starting from 10.5%'
    },
    {
      icon: DocumentCheckIcon,
      title: 'Minimal Documentation',
      description: 'Just upload basic documents and get started'
    }
  ];

  return (
    <div className="w-full max-w-2xl mx-auto text-center px-2 sm:px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Hero Section */}
        <div className="mb-8 sm:mb-12">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full mx-auto mb-4 sm:mb-6 flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #2F4CDD, #4F6FFF)' }}
          >
            <CurrencyDollarIcon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
          </motion.div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4" style={{ color: '#435179' }}>
            Welcome to MiFin Instant Loan
          </h1>
          <p className="text-sm sm:text-base lg:text-lg mb-4 sm:mb-6 px-2 sm:px-0" style={{ color: '#3E4954' }}>
            Get instant personal loans up to ₹5,00,000 with our AI-powered approval system. 
            <br className="hidden sm:block" />
            <span className="block sm:inline">Complete the application in just a few simple steps.</span>
          </p>

          {/* Loan Amount Highlight */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 sm:p-6 mb-6 sm:mb-8 border border-blue-200 mx-2 sm:mx-0"
          >
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold" style={{ color: '#2F4CDD' }}>₹5,00,000</div>
                <div className="text-xs sm:text-sm text-mifin-content">Maximum Amount</div>
              </div>
              <div className="hidden sm:block w-px h-12 bg-gray-300"></div>
              <div className="block sm:hidden w-12 h-px bg-gray-300"></div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold" style={{ color: '#2F4CDD' }}>10.5%</div>
                <div className="text-xs sm:text-sm text-mifin-content">Starting Rate</div>
              </div>
              <div className="hidden sm:block w-px h-12 bg-gray-300"></div>
              <div className="block sm:hidden w-12 h-px bg-gray-300"></div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold" style={{ color: '#2F4CDD' }}>10 min</div>
                <div className="text-xs sm:text-sm text-mifin-content">Quick Approval</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <feature.icon className="w-8 h-8 mb-3 mx-auto" style={{ color: '#2F4CDD' }} />
              <h3 className="font-semibold text-mifin-heading-secondary mb-2">
                {feature.title}
              </h3>
              <p className="text-mifin-content text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <button
  onClick={onNext}
  className="bg-white border-2 font-medium text-lg px-8 py-4 rounded-lg transition-colors duration-200 shadow-lg"
  style={{
    borderColor: '#D1D5DB',
    color: '#4B5563' // Tailwind's gray-600
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.backgroundColor = '#2F4CDD';
    e.currentTarget.style.color = 'white';
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.backgroundColor = 'white';
    e.currentTarget.style.color = '#4B5563';
  }}
>
  Start Your Application →
</button>

          
          <p className="text-xs text-gray-500 mt-4">
            By continuing, you agree to our Terms & Conditions and Privacy Policy
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
