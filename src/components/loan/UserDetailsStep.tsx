import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircleIcon, ExclamationCircleIcon } from '@heroicons/react/24/solid';

interface PersonalDetails {
  fullName: string;
  mobile: string;
  email: string;
  dateOfBirth: string;
}

interface UserDetailsStepProps {
  data: PersonalDetails;
  onNext: () => void;
  onPrev: () => void;
  onUpdate: (data: PersonalDetails) => void;
}

export default function UserDetailsStep({ data, onNext, onPrev, onUpdate }: UserDetailsStepProps) {
  const [formData, setFormData] = useState<PersonalDetails>(data);
  const [showOTP, setShowOTP] = useState(false);
  const [otp, setOtp] = useState('');
  const [mobileVerified, setMobileVerified] = useState(false);
  const [otpTimer, setOtpTimer] = useState(60);
  const [errors, setErrors] = useState<Partial<PersonalDetails>>({});

  const validateForm = () => {
    const newErrors: Partial<PersonalDetails> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      newErrors.mobile = 'Please enter a valid 10-digit mobile number';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof PersonalDetails, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const sendOTP = () => {
    if (!formData.mobile || !/^[6-9]\d{9}$/.test(formData.mobile)) {
      setErrors(prev => ({ ...prev, mobile: 'Please enter a valid mobile number first' }));
      return;
    }

    setShowOTP(true);
    setOtpTimer(60);
    
    // Simulate OTP timer
    const timer = setInterval(() => {
      setOtpTimer(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const verifyOTP = () => {
    // Mock OTP verification (in real app, this would be an API call)
    if (otp === '123456' || otp.length === 6) {
      setMobileVerified(true);
      setShowOTP(false);
    } else {
      alert('Invalid OTP. Please try again.');
    }
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      return;
    }

    if (!mobileVerified) {
      alert('Please verify your mobile number first');
      return;
    }

    onUpdate(formData);
    onNext();
  };

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8 px-2 sm:px-0">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold mb-2 sm:mb-3" style={{ color: '#435179' }}>
            Personal Information
          </h2>
          <p className="text-sm sm:text-base px-4 sm:px-0" style={{ color: '#3E4954' }}>
            Please provide your basic details to continue with the loan application
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 sm:p-6 lg:p-8">
          <div className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block font-medium mb-2" style={{ fontSize: '14px', color: '#000', lineHeight: '24px' }}>
               Name *
              </label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
                className={`w-full px-4 py-2 border rounded-lg text-base text-gray-900 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-mifin-primary focus:border-transparent transition-colors ${
                  errors.fullName ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter your full name"
              />
              {errors.fullName && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <ExclamationCircleIcon className="w-4 h-4 mr-1" />
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block font-medium mb-2" style={{ fontSize: '14px', color: '#000', lineHeight: '24px' }}>
                Mobile Number *
              </label>
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
                <input
                  type="tel"
                  value={formData.mobile}
                  onChange={(e) => handleInputChange('mobile', e.target.value)}
                  className={`w-full sm:flex-1 px-4 py-2 border rounded-lg text-base text-gray-900 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-mifin-primary focus:border-transparent transition-colors ${
                    errors.mobile ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter 10-digit mobile number"
                  maxLength={10}
                />
                {!mobileVerified ? (
                  <button
                    type="button"
                    onClick={sendOTP}
                    className="w-full sm:w-auto bg-white border-2 font-medium text-base px-6 py-3 rounded-lg transition-colors"
                    style={{ 
                      borderColor: '#D1D5DB', 
                      color: '#000'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#2F4CDD';
                      e.currentTarget.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'white';
                      e.currentTarget.style.color = '#000';
                    }}
                  >
                    Send OTP
                  </button>
                ) : (
                  <div className="flex items-center px-4 py-2 bg-green-50 border border-green-200 rounded-mifin">
                    <CheckCircleIcon className="w-5 h-5 text-green-600 mr-2" />
                    <span className="text-green-600 text-sm font-medium">Verified</span>
                  </div>
                )}
              </div>
              {errors.mobile && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <ExclamationCircleIcon className="w-4 h-4 mr-1" />
                  {errors.mobile}
                </p>
              )}
            </div>

            {/* OTP Modal */}
            {showOTP && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-mifin-tab-active-bg border border-mifin-primary rounded-lg p-6"
              >
                <h3 className="font-semibold text-mifin-heading-secondary mb-2">
                  Verify Mobile Number
                </h3>
                <p className="text-mifin-content text-sm mb-4">
                  We&apos;ve sent a 6-digit OTP to +91 {formData.mobile}
                </p>
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 mb-4">
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full sm:flex-1 px-4 py-2 border border-gray-300 rounded-lg text-base text-gray-900 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-mifin-primary transition-colors"
                    placeholder="Enter 6-digit OTP"
                    maxLength={6}
                  />
                  <button
                    onClick={verifyOTP}
                    className="w-full sm:w-auto bg-white border-2 font-medium text-base px-6 py-3 rounded-lg transition-colors"
                    style={{ 
                      borderColor: '#D1D5DB', 
                      color: '#000'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#2F4CDD';
                      e.currentTarget.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'white';
                      e.currentTarget.style.color = '#000';
                    }}
                  >
                    Verify
                  </button>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-2 sm:space-y-0 text-sm">
                  <span className="text-mifin-content text-center sm:text-left">
                    {otpTimer > 0 ? `Resend OTP in ${otpTimer}s` : 'OTP expired'}
                  </span>
                  {otpTimer === 0 && (
                    <button
                      onClick={sendOTP}
                      className="w-full sm:w-auto bg-white border-2 font-medium text-base px-6 py-3 rounded-lg transition-colors"
                      style={{ 
                        borderColor: '#D1D5DB', 
                        color: '#000'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#2F4CDD';
                        e.currentTarget.style.color = 'white';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'white';
                        e.currentTarget.style.color = '#000';
                      }}
                    >
                      Resend OTP
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {/* Email */}
            <div>
              <label className="block font-medium mb-2" style={{ fontSize: '14px', color: '#000', lineHeight: '24px' }}>
                Email ID *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className={`w-full px-4 py-2 border rounded-lg text-base text-gray-900 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-mifin-primary focus:border-transparent transition-colors ${
                  errors.email ? 'border-red-500' : 'border-gray-300'
                } `}
                placeholder="Enter your email address"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <ExclamationCircleIcon className="w-4 h-4 mr-1" />
                  {errors.email}
                </p>
              )}
            </div>

            {/* Date of Birth */}
            <div>
              <label className="block font-medium mb-2" style={{ fontSize: '14px', color: '#000', lineHeight: '24px' }}>
                Date of Birth *
              </label>
              <input
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                className={`w-full px-4 py-2 border rounded-lg text-base text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-mifin-primary focus:border-transparent transition-colors ${
                  errors.dateOfBirth ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.dateOfBirth && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <ExclamationCircleIcon className="w-4 h-4 mr-1" />
                  {errors.dateOfBirth}
                </p>
              )}
            </div>


          </div>

          {/* Action Buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={onPrev}
              className="bg-white border-2 font-medium text-base px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors" style={{ borderColor: '#D1D5DB', color: '#000' }}
            >
              ← Back
            </button>
            <button
              onClick={handleSubmit}
              className="bg-white border-2 font-medium text-base px-6 py-3 rounded-lg transition-colors"
              style={{ 
                borderColor: '#D1D5DB', 
                color: '#000'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#2F4CDD';
                e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.color = '#000';
              }}
            >
              Next →
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
