'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  IdentificationIcon,
  DevicePhoneMobileIcon
} from '@heroicons/react/24/outline';

interface PersonalDetails {
  fullName?: string;
  mobile?: string;
}

interface AadhaarVerificationInfo {
  status: VerificationStatus;
  aadhaarNumber?: string;
  verifiedAt?: string;
}

interface AadhaarData {
  aadhaarNumber?: string;
  personalDetails?: PersonalDetails;
  aadhaarVerification?: AadhaarVerificationInfo;
}

interface AadhaarVerificationStepProps {
  data: AadhaarData;
  onNext: () => void;
  onPrev: () => void;
  onUpdate: (data: AadhaarData) => void;
}

type VerificationStatus = 'pending' | 'otp-sent' | 'verifying' | 'verified' | 'failed';

export default function AadhaarVerificationStep({ data, onNext, onPrev, onUpdate }: AadhaarVerificationStepProps) {
  const aadhaarNumber = data?.aadhaarNumber || '';
  const [verificationStatus, setVerificationStatus] = useState<VerificationStatus>('pending');
  const [otp, setOtp] = useState('');
  const [verificationProgress, setVerificationProgress] = useState(0);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleSendOTP = () => {
    setVerificationStatus('otp-sent');
    setCountdown(30);
  };

  const handleVerifyOTP = () => {
    setVerificationStatus('verifying');
    setVerificationProgress(0);

    // Simulate verification process
    const interval = setInterval(() => {
      setVerificationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setVerificationStatus('verified');
          return 100;
        }
        return prev + 15;
      });
    }, 200);
  };

  const handleContinue = () => {
    onUpdate({
      ...data,
      aadhaarVerification: {
        status: verificationStatus,
        aadhaarNumber: aadhaarNumber,
        verifiedAt: new Date().toISOString()
      }
    });
    onNext();
  };


  const getStatusIcon = () => {
    switch (verificationStatus) {
      case 'pending':
        return <IdentificationIcon className="w-12 h-12 sm:w-16 sm:h-16 text-blue-500" />;
      case 'otp-sent':
        return <DevicePhoneMobileIcon className="w-12 h-12 sm:w-16 sm:h-16 text-yellow-500" />;
      case 'verifying':
        return <ClockIcon className="w-12 h-12 sm:w-16 sm:h-16 text-yellow-500 animate-spin" />;
      case 'verified':
        return <CheckCircleIcon className="w-12 h-12 sm:w-16 sm:h-16 text-green-500" />;
      case 'failed':
        return <ExclamationTriangleIcon className="w-12 h-12 sm:w-16 sm:h-16 text-red-500" />;
    }
  };

  const getStatusMessage = () => {
    switch (verificationStatus) {
      case 'pending':
        return {
          title: 'Aadhaar Card Verification',
          message: 'Click below to start verifying your Aadhaar card details'
        };
      case 'otp-sent':
        return {
          title: 'OTP Sent to Registered Mobile',
          message: 'Enter the OTP sent to your Aadhaar-linked mobile number'
        };
      case 'verifying':
        return {
          title: 'Verifying Aadhaar Details...',
          message: 'Please wait while we verify your Aadhaar card information'
        };
      case 'verified':
        return {
          title: 'Aadhaar Verification Successful',
          message: 'Your Aadhaar card has been successfully verified'
        };
      case 'failed':
        return {
          title: 'Aadhaar Verification Failed',
          message: 'Unable to verify your Aadhaar card. Please check the details and try again'
        };
    }
  };

  const statusInfo = getStatusMessage();

  return (
    <div className="w-full max-w-2xl mx-auto px-2 sm:px-0">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8 px-2 sm:px-0">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold mb-2 sm:mb-3" style={{ color: '#435179' }}>
            Aadhaar Card Verification
          </h2>
          <p className="text-sm sm:text-base px-4 sm:px-0" style={{ color: '#3E4954' }}>
            We need to verify your Aadhaar card details for identity confirmation
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 sm:p-6 lg:p-8">
          {/* Aadhaar Details Display */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 sm:p-6 mb-6 sm:mb-8">
            <div className="flex items-center mb-4">
              <IdentificationIcon className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" style={{ color: '#2F4CDD' }} />
              <h3 className="font-semibold text-sm sm:text-base" style={{ color: '#435179' }}>
                Aadhaar Card Information
              </h3>
            </div>
            
            <div className="space-y-3">
              <div>
                <label className="block text-xs sm:text-sm font-medium mb-1" style={{ color: '#000', lineHeight: '24px' }}>
                  Aadhaar Number
                </label>
                <div className="bg-white border border-gray-300 rounded-lg px-3 sm:px-4 py-2 sm:py-3">
                  <span className="text-sm sm:text-base font-mono" style={{ color: '#3E4954' }}>
                    {aadhaarNumber ? `XXXX XXXX ${aadhaarNumber.slice(-4)}` : 'XXXX XXXX 0000'}
                  </span>
                </div>
              </div>
              
              {data?.personalDetails?.fullName && (
                <div>
                  <label className="block text-xs sm:text-sm font-medium mb-1" style={{ color: '#000', lineHeight: '24px' }}>
                    Name (as per Aadhaar)
                  </label>
                  <div className="bg-white border border-gray-300 rounded-lg px-3 sm:px-4 py-2 sm:py-3">
                    <span className="text-sm sm:text-base" style={{ color: '#3E4954' }}>
                      {data.personalDetails.fullName}
                    </span>
                  </div>
                </div>
              )}

              {data?.personalDetails?.mobile && (
                <div>
                  <label className="block text-xs sm:text-sm font-medium mb-1" style={{ color: '#000', lineHeight: '24px' }}>
                    Registered Mobile
                  </label>
                  <div className="bg-white border border-gray-300 rounded-lg px-3 sm:px-4 py-2 sm:py-3">
                    <span className="text-sm sm:text-base" style={{ color: '#3E4954' }}>
                      {data.personalDetails.mobile.replace(/(\d{2})(\d{4})(\d{4})/, 'XX$2$3')}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Verification Status */}
          <div className="text-center mb-6 sm:mb-8">
            <div className="mb-4 sm:mb-6">
              {getStatusIcon()}
            </div>
            
            <h3 className="text-lg sm:text-xl font-semibold mb-2" style={{ color: '#435179' }}>
              {statusInfo.title}
            </h3>
            <p className="text-sm sm:text-base mb-4" style={{ color: '#3E4954' }}>
              {statusInfo.message}
            </p>

            {/* OTP Input */}
            {verificationStatus === 'otp-sent' && (
              <div className="max-w-sm mx-auto mb-4">
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="Enter 6-digit OTP"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-center text-lg font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
                  maxLength={6}
                />
                {countdown > 0 && (
                  <p className="text-xs sm:text-sm mt-2" style={{ color: '#3E4954' }}>
                    Resend OTP in {countdown}s
                  </p>
                )}
              </div>
            )}

            {/* Progress Bar for Verification */}
            {verificationStatus === 'verifying' && (
              <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3 mb-4">
                <motion.div
                  className="h-2 sm:h-3 rounded-full"
                  style={{ backgroundColor: '#2F4CDD' }}
                  initial={{ width: 0 }}
                  animate={{ width: `${verificationProgress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            )}
          </div>

          {/* Verification Features */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6 mb-6 sm:mb-8">
            <h4 className="font-semibold text-sm sm:text-base mb-3 sm:mb-4" style={{ color: '#435179' }}>
              What we verify:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div className="flex items-center">
                <CheckCircleIcon className="w-4 h-4 mr-2 text-green-500 flex-shrink-0" />
                <span className="text-xs sm:text-sm" style={{ color: '#3E4954' }}>Aadhaar Number Validity</span>
              </div>
              <div className="flex items-center">
                <CheckCircleIcon className="w-4 h-4 mr-2 text-green-500 flex-shrink-0" />
                <span className="text-xs sm:text-sm" style={{ color: '#3E4954' }}>Name Matching</span>
              </div>
              <div className="flex items-center">
                <CheckCircleIcon className="w-4 h-4 mr-2 text-green-500 flex-shrink-0" />
                <span className="text-xs sm:text-sm" style={{ color: '#3E4954' }}>Mobile Verification</span>
              </div>
              <div className="flex items-center">
                <CheckCircleIcon className="w-4 h-4 mr-2 text-green-500 flex-shrink-0" />
                <span className="text-xs sm:text-sm" style={{ color: '#3E4954' }}>Address Details</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button
              onClick={onPrev}
              className="w-full sm:w-auto px-6 py-3 border border-gray-300 rounded-lg font-medium text-sm sm:text-base transition-colors"
              style={{ color: '#3E4954' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#F3F4F6';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
              }}
            >
            ← Back
            </button>

            {verificationStatus === 'pending' && (
              <button
                onClick={handleSendOTP}
                className="w-full sm:flex-1 px-6 py-3 rounded-lg font-medium text-sm sm:text-base text-white transition-colors"
                style={{ backgroundColor: '#2F4CDD' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#1E40AF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#2F4CDD';
                }}
              >
                Send OTP for Verification
              </button>
            )}

            {verificationStatus === 'otp-sent' && (
              <button
                onClick={handleVerifyOTP}
                disabled={otp.length !== 6}
                className="w-full sm:flex-1 px-6 py-3 rounded-lg font-medium text-sm sm:text-base text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: otp.length === 6 ? '#2F4CDD' : '#9CA3AF' }}
                onMouseEnter={(e) => {
                  if (otp.length === 6) {
                    e.currentTarget.style.backgroundColor = '#1E40AF';
                  }
                }}
                onMouseLeave={(e) => {
                  if (otp.length === 6) {
                    e.currentTarget.style.backgroundColor = '#2F4CDD';
                  }
                }}
              >
                Verify OTP
              </button>
            )}

            {verificationStatus === 'verified' && (
              <button
                onClick={handleContinue}
                className="w-full sm:flex-1 px-6 py-3 rounded-lg font-medium text-sm sm:text-base text-white transition-colors"
                style={{ backgroundColor: '#10B981' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#059669';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#10B981';
                }}
              >
                Continue to Next Step
              </button>
            )}

            {verificationStatus === 'failed' && (
              <button
                onClick={handleSendOTP}
                className="w-full sm:flex-1 px-6 py-3 rounded-lg font-medium text-sm sm:text-base text-white transition-colors"
                style={{ backgroundColor: '#EF4444' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#DC2626';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#EF4444';
                }}
              >
                Retry Verification
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
