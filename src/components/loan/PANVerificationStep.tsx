'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  DocumentTextIcon,
  CheckCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  DevicePhoneMobileIcon,
} from '@heroicons/react/24/outline';

interface PersonalDetails {
  fullName?: string;
  mobile?: string;
}

interface KYCDocuments {
  panNumber?: string;
}

interface PANVerificationStepData {
  personalDetails?: PersonalDetails;
  kycDocuments?: KYCDocuments;
  panVerification?: {
    status: VerificationStatus;
    panNumber?: string;
    verifiedAt?: string;
  };
}

interface PANVerificationStepProps {
  data: PANVerificationStepData;
  onNext: () => void;
  onPrev: () => void;
  onUpdate: (data: PANVerificationStepData) => void;
}

type VerificationStatus = 'pending' | 'otp-sent' | 'verifying' | 'verified' | 'failed';

export default function PANVerificationStep({
  data,
  onNext,
  onPrev,
  onUpdate,
}: PANVerificationStepProps) {
  const panNumber = data?.kycDocuments?.panNumber || '';
  const [verificationStatus, setVerificationStatus] = useState<VerificationStatus>('pending');
  const [otp, setOtp] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [verificationProgress, setVerificationProgress] = useState(0);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleSendOTP = () => {
    setVerificationStatus('otp-sent');
    setCountdown(30);
    setOtp('');
  };

  const handleVerifyOTP = () => {
    if (otp === '123456') {
      setVerificationStatus('verifying');
      const interval = setInterval(() => {
        setVerificationProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setVerificationStatus('verified');
            return 100;
          }
          return prev + 20;
        });
      }, 250);
    } else {
      setVerificationStatus('failed');
    }
  };

  const handleContinue = () => {
    onUpdate({
      ...data,
      panVerification: {
        status: verificationStatus,
        panNumber,
        verifiedAt: new Date().toISOString(),
      },
    });
    onNext();
  };

  const getStatusIcon = () => {
    switch (verificationStatus) {
      case 'pending':
        return <DocumentTextIcon className="w-12 h-12 sm:w-16 sm:h-16 text-blue-500" />;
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
          title: 'PAN Card Verification',
          message: 'Click below to start verifying your PAN card details.',
        };
      case 'otp-sent':
        return {
          title: 'OTP Sent to Registered Mobile',
          message: 'Enter the OTP sent to your PAN-linked mobile number.',
        };
      case 'verifying':
        return {
          title: 'Verifying PAN Details...',
          message: 'Please wait while we verify your PAN card.',
        };
      case 'verified':
        return {
          title: 'PAN Verification Successful',
          message: 'Your PAN has been successfully verified.',
        };
      case 'failed':
        return {
          title: 'Verification Failed',
          message: 'Invalid OTP or an error occurred. Please try again.',
        };
    }
  };

  const statusInfo = getStatusMessage();

  return (
    <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 lg:px-0">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#435179]">PAN Card Verification</h2>
          <p className="text-sm sm:text-base text-[#3E4954] mt-1">
            We need to verify your PAN card details for compliance.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
          {/* PAN Card Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="text-sm font-semibold text-[#435179] mb-3">PAN Card Information</div>
            <div className="mb-3">
              <label className="block text-xs font-medium text-gray-800 mb-1">PAN Number</label>
              <div className="border border-gray-300 px-4 py-2 rounded bg-white text-sm font-mono text-gray-700">
                {panNumber || 'XXXXX0000X'}
              </div>
            </div>
            {data?.personalDetails?.fullName && (
              <div>
                <label className="block text-xs font-medium text-gray-800 mb-1">Name (as per PAN)</label>
                <div className="border border-gray-300 px-4 py-2 rounded bg-white text-sm text-gray-700">
                  {data.personalDetails.fullName}
                </div>
              </div>
            )}
          </div>

          {/* Status + OTP */}
          <div className="text-center mb-6">
            <div className="mb-4">{getStatusIcon()}</div>
            <h3 className="text-lg sm:text-xl font-semibold text-[#435179] mb-2">{statusInfo.title}</h3>
            <p className="text-sm sm:text-base text-[#3E4954] mb-4">{statusInfo.message}</p>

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
                  <p className="text-xs sm:text-sm mt-2 text-[#3E4954]">Resend OTP in {countdown}s</p>
                )}
              </div>
            )}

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

          {/* What we verify */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
            <h4 className="font-semibold text-sm sm:text-base text-[#435179] mb-3">What we verify:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {['PAN Number Validity', 'Name Matching', 'Active Status', 'IT Records'].map((item) => (
                <div className="flex items-center" key={item}>
                  <CheckCircleIcon className="w-4 h-4 mr-2 text-green-500 flex-shrink-0" />
                  <span className="text-xs sm:text-sm text-[#3E4954]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={onPrev}
              className="w-full sm:w-auto px-6 py-3 border border-gray-300 rounded-lg text-sm sm:text-base text-[#3E4954] hover:bg-gray-100 transition"
            >
              ← Back
            </button>

            {verificationStatus === 'pending' && (
              <button
                onClick={handleSendOTP}
                className="w-full sm:flex-1 px-6 py-3 rounded-lg text-white text-sm sm:text-base transition"
                style={{ backgroundColor: '#2F4CDD' }}
              >
                Send OTP to Verify
              </button>
            )}

            {verificationStatus === 'otp-sent' && (
              <button
                onClick={handleVerifyOTP}
                disabled={otp.length !== 6}
                className={`w-full sm:flex-1 px-6 py-3 rounded-lg text-white text-sm sm:text-base transition ${
                  otp.length === 6 ? '' : 'opacity-50 cursor-not-allowed'
                }`}
                style={{ backgroundColor: '#2F4CDD' }}
              >
                Verify OTP
              </button>
            )}

            {verificationStatus === 'verified' && (
              <button
                onClick={handleContinue}
                className="w-full sm:flex-1 px-6 py-3 rounded-lg text-white text-sm sm:text-base transition"
                style={{ backgroundColor: '#10B981' }}
              >
                Continue to Next Step
              </button>
            )}

            {verificationStatus === 'failed' && (
              <button
                onClick={handleSendOTP}
                className="w-full sm:flex-1 px-6 py-3 rounded-lg text-white text-sm sm:text-base transition"
                style={{ backgroundColor: '#EF4444' }}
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
