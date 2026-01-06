'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WelcomeStep from '@/components/loan/WelcomeStep';
import UserDetailsStep from '@/components/loan/UserDetailsStep';
import KYCDocumentsStep from '@/components/loan/KYCDocumentsStep';
import PANVerificationStep from '@/components/loan/PANVerificationStep';
import AadhaarVerificationStep from '@/components/loan/AadhaarVerificationStep';
import SelfieStep from '@/components/loan/SelfieStep';
import IncomeProofStep from '@/components/loan/IncomeProofStep';
import BankVerificationStep from '@/components/loan/BankVerificationStep';
import BureauCheckStep from '@/components/loan/BureauCheckStep';
import AIRiskCheckStep from '@/components/loan/AIRiskCheckStep';
import ArrowStepper from '@/components/loan/ArrowStepper';
import Image from 'next/image';
type VerificationStatus = 'pending' | 'otp-sent' | 'verifying' | 'verified' | 'failed';

export interface LoanApplicationData {
  aadhaarVerification?: {
    status?: string;
    aadhaarNumber?: string;
    verifiedAt?: string;
  };
  personalDetails: {
    fullName: string;
    mobile: string;
    email: string;
    dateOfBirth: string;
  };

  kycDocuments: {
    panCard?: File;
    aadhaarCard?: File;
    panNumber?: string;
    aadhaarNumber?: string;
  };
  verification: {
    panVerified: boolean;
    aadhaarVerified: boolean;
    faceMatchVerified: boolean;
  };
  incomeProof: {
    salarySlips?: File[];
    bankStatements?: File[];
    employerName?: string;
    monthlySalary?: number;
  };
  bankDetails: {
    accountNumber?: string;
    ifscCode?: string;
    bankName?: string;
    balance?: number;
  };
  creditScore?: number;
  riskAssessment?: {
    score: number;
    status: 'approved' | 'rejected' | 'pending';
    reasons?: string[];
  };
}

const steps = [
  'Welcome',
  'Personal Details',
  'KYC Documents',
  'PAN Verification',
  'Aadhaar Verification',
  'Selfie Verification',
  'Income Proof',
  'Bank Verification',
  'Bureau Check',
  'AI Risk Assessment',
];

export default function LoanApplicationPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [applicationData, setApplicationData] = useState<LoanApplicationData>({
    personalDetails: {
      fullName: '',
      mobile: '',
      email: '',
      dateOfBirth: '',
    },
    kycDocuments: {},
    verification: {

      panVerified: false,
      aadhaarVerified: false,
      faceMatchVerified: false,
    },
    incomeProof: {},
    bankDetails: {},
    aadhaarVerification: {},
  });

  const updateApplicationData = (stepData: Partial<LoanApplicationData>) => {
    setApplicationData((prev) => ({ ...prev, ...stepData }));
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <WelcomeStep onNext={nextStep} />;
      case 1:
        return (
          <UserDetailsStep
            data={applicationData.personalDetails}
            onNext={nextStep}
            onPrev={prevStep}
            onUpdate={(data) => updateApplicationData({ personalDetails: data })}
          />
        );
      case 2:
        return (
          <KYCDocumentsStep
            data={applicationData.kycDocuments}
            onNext={nextStep}
            onPrev={prevStep}
            onUpdate={(data) => updateApplicationData({ kycDocuments: data })}
          />
        );
      case 3:
        return (
          <PANVerificationStep
            data={applicationData}
            onNext={nextStep}
            onPrev={prevStep}
            onUpdate={(data) => updateApplicationData({ verification: { ...applicationData.verification, ...data.panVerification } })}
          />
        );
      case 4:
        return (
          <AadhaarVerificationStep
            data={{
              personalDetails: applicationData.personalDetails,
              aadhaarVerification: {
                status: (applicationData.aadhaarVerification?.status as VerificationStatus) ?? 'pending',
                aadhaarNumber: applicationData.aadhaarVerification?.aadhaarNumber,
                verifiedAt: applicationData.aadhaarVerification?.verifiedAt,
              }
            }}
            onNext={nextStep}
            onPrev={prevStep}
            onUpdate={(aadhaarData) => {
              updateApplicationData({
                personalDetails: {
                  ...applicationData.personalDetails,
                  ...aadhaarData.personalDetails,
                },
                aadhaarVerification: aadhaarData.aadhaarVerification
              });
            }}
          />
        );
      case 5:
        return (
          <SelfieStep
            data={applicationData}
            onNext={nextStep}
            onPrev={prevStep}
            onUpdate={(data) => updateApplicationData({ verification: { ...applicationData.verification, ...data.verification } })}
          />
        );
      case 6:
        return (
          <IncomeProofStep
            data={applicationData.incomeProof}
            onNext={nextStep}
            onPrev={prevStep}
            onUpdate={(data) => updateApplicationData({ incomeProof: data })}
          />
        );
      case 7:
        return (
          <BankVerificationStep
            data={applicationData.bankDetails}
            onNext={nextStep}
            onPrev={prevStep}
            onUpdate={(data) => updateApplicationData({ bankDetails: data })}
          />
        );
      case 8:
        return (
          <BureauCheckStep
            data={applicationData}
            onNext={nextStep}
            onPrev={prevStep}
            onUpdate={updateApplicationData}
          />
        );
      case 9:
        return (
          <AIRiskCheckStep
            data={applicationData}
            onPrev={prevStep}
            onUpdate={updateApplicationData}
          />
        );
      default:
        return <WelcomeStep onNext={nextStep} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-poppins">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-3 sm:px-4 py-2 sm:py-3 min-h-[48px] flex items-center">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center space-x-2">
              <Image
                src="/favicon.ico"
                alt="MiFin Logo"
                width={48}
                height={48}
                className="w-12 h-12"
              />

              <div className="leading-tight">
                <div
                  className="font-bold text-xl sm:text-2xl"
                  style={{ color: '#1576a4', fontFamily: 'Poppins, sans-serif' }}
                >
                  miFIN
                </div>

                <div
                  className="text-xs sm:text-sm font-medium"
                  style={{ color: '#1576a4', fontFamily: 'Poppins, sans-serif', marginTop: '-4px' }}
                >
                  qualtech
                </div>
              </div>
            </div>

            <div className="text-xs sm:text-sm font-medium" style={{ color: '#3E4954' }}>
              <span className="hidden sm:inline">
                Step {currentStep + 1} of {steps.length}
              </span>
              <span className="sm:hidden">
                {currentStep + 1}/{steps.length}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <ArrowStepper steps={steps} currentStep={currentStep} />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-3 sm:px-4 py-4 sm:py-6 lg:py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </main>
      {/* Footer */}
      <footer className="w-full bg-gray-200 border-t border-gray-200 text-xs sm:text-sm text-center text-[#3E4954] py-2 mt-8 font-poppins flex items-center justify-center relative">
        <span className="mx-auto">
          © Copyright Qualtech Solutions Pvt. Ltd. All Rights Reserved.
        </span>
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[11px] sm:text-xs text-gray-400">
          v 2.11.5
        </span>
      </footer>
    </div>
  );
}
