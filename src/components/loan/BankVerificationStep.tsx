import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BuildingLibraryIcon,
  ShieldCheckIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  BanknotesIcon,
  CreditCardIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

interface BankDetails {
  accountNumber?: string;
  ifscCode?: string;
  bankName?: string;
  balance?: number;
}

interface BankVerificationStepProps {
  data: BankDetails;
  onNext: () => void;
  onPrev: () => void;
  onUpdate: (data: BankDetails) => void;
}

interface BankData {
  accountNumber: string;
  accountHolderName: string;
  bankName: string;
  branchName: string;
  ifscCode: string;
  accountType: string;
  balance: number;
  lastTransactionDate: string;
  salaryCredits: number;
  averageMonthlyBalance: number;
}

type VerificationStep = 'select' | 'login' | 'otp' | 'processing' | 'success' | 'failed';

export default function BankVerificationStep({ onNext, onPrev, onUpdate }: BankVerificationStepProps) {
  const [showOtherDropdown, setShowOtherDropdown] = useState(false);
  const otherBanks: string[] = [
    "State Bank of India",
    "HDFC Bank",
    "ICICI Bank",
    "Axis Bank",
    "Punjab National Bank",
    "Bank of Baroda",
    "Canara Bank",
    "Union Bank of India",
    "IDFC FIRST Bank",
    "IndusInd Bank",
    "Kotak Mahindra Bank",
    "Yes Bank",
    "Central Bank of India",
    "Indian Bank",
    "Bank of India",
    "UCO Bank",
    "Indian Overseas Bank",
    "Punjab & Sind Bank",
    "Federal Bank",
    "South Indian Bank",
    "RBL Bank",
    "Bandhan Bank",
    "Dhanlaxmi Bank",
    "Jammu & Kashmir Bank",
    "Karnataka Bank",
    "Karur Vysya Bank",
    "City Union Bank",
    "Saraswat Bank",
    "Tamilnad Mercantile Bank",
    "Bank of Maharashtra",
    "Andhra Bank (merged)",
    "Corporation Bank (merged)"
  ];
  const [selectedBank, setSelectedBank] = useState('');
  const [verificationStep, setVerificationStep] = useState<VerificationStep>('select');
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [otp, setOtp] = useState('');
  const [otpTimer, setOtpTimer] = useState(0);
  const [extractedData, setExtractedData] = useState<BankData | null>(null);

  const banks = [
    { id: 'hdfc', name: 'HDFC Bank', logo: '🏦' },
    { id: 'icici', name: 'ICICI Bank', logo: '🏦' },
    { id: 'sbi', name: 'State Bank of India', logo: '🏦' },
    { id: 'axis', name: 'Axis Bank', logo: '🏦' },
    { id: 'kotak', name: 'Kotak Mahindra Bank', logo: '🏦' },
    { id: 'pnb', name: 'Punjab National Bank', logo: '🏦' },
    { id: 'bob', name: 'Bank of Baroda', logo: '🏦' },
    { id: 'canara', name: 'Canara Bank', logo: '🏦' }
  ];

  const handleBankSelect = (bankId: string) => {
    setSelectedBank(bankId);
    setVerificationStep('login');
  };

  const handleLogin = async () => {
    if (!credentials.username || !credentials.password) {
      alert('Please enter your login credentials');
      return;
    }

    setVerificationStep('otp');
    setOtpTimer(60);
    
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

  const handleOtpVerification = async () => {
    if (otp.length !== 6) {
      alert('Please enter a valid 6-digit OTP');
      return;
    }

    setVerificationStep('processing');

    // Simulate bank data extraction
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Mock bank data
    const mockBankData: BankData = {
      accountNumber: '****7890',
      accountHolderName: 'John Doe',
      bankName: banks.find(b => b.id === selectedBank)?.name || 'Selected Bank',
      branchName: 'Main Branch, Mumbai',
      ifscCode: 'HDFC0001234',
      accountType: 'Savings Account',
      balance: 245000,
      lastTransactionDate: '2024-12-25',
      salaryCredits: 6,
      averageMonthlyBalance: 180000
    };

    setExtractedData(mockBankData);
    setVerificationStep('success');

    onUpdate({
      accountNumber: mockBankData.accountNumber,
      ifscCode: mockBankData.ifscCode,
      bankName: mockBankData.bankName,
      balance: mockBankData.balance
    });
  };

  const handleSubmit = () => {
    if (verificationStep !== 'success') {
      alert('Please complete bank verification first');
      return;
    }
    onNext();
  };

  const resendOtp = () => {
    setOtpTimer(60);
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

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-mifin-h1 text-mifin-heading-primary font-semibold mb-2">
            Bank Account Verification
          </h2>
          <p className="text-mifin-content">
            Connect your bank account securely to verify your financial information
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 sm:p-8">
          {/* Bank Selection */}
          {verificationStep === 'select' && (
            <div>
              <h3 className="font-semibold text-mifin-heading-secondary mb-6 flex items-center">
                <BuildingLibraryIcon className="w-5 h-5 mr-2 text-mifin-primary" />
                Select Your Bank
              </h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
                {banks.map((bank) => (
  <button
    key={bank.id}
    onClick={() => handleBankSelect(bank.id)}
    className="flex flex-col items-center p-3 sm:p-4 border-2 border-gray-200 rounded-lg hover:border-mifin-primary hover:bg-mifin-tab-active-bg transition-colors"
  >
    <span className="text-xl sm:text-2xl mb-1 sm:mb-2">{bank.logo}</span>
    <span className="text-xs sm:text-sm font-medium text-mifin-heading-secondary text-center">
      {bank.name}
    </span>
  </button>
))}

{/* Other dropdown trigger */}
<div className="relative">
  <button
    type="button"
    className="flex flex-col items-center p-3 sm:p-4 border-2 border-gray-200 rounded-lg hover:border-mifin-primary hover:bg-mifin-tab-active-bg transition-colors w-full"
    onClick={() => setShowOtherDropdown((v) => !v)}
    aria-haspopup="listbox"
    aria-expanded={showOtherDropdown ? 'true' : 'false'}
  >
    <span className="text-xl sm:text-2xl mb-1 sm:mb-2">🏦</span>
    <span className="text-xs sm:text-sm font-medium text-mifin-heading-secondary text-center">
      Other
    </span>
  </button>
  {showOtherDropdown && (
    <div className="absolute left-0 z-10 mt-2 w-64 max-h-72 overflow-y-auto bg-white border border-gray-200 rounded-lg shadow-lg">
      <ul className="divide-y divide-gray-100" role="listbox">
        {otherBanks.map((bank) => (
          <li
            key={bank}
            role="option"
            aria-selected={false}
            className="px-4 py-2 hover:bg-mifin-tab-active-bg cursor-pointer text-mifin-heading-secondary text-sm"
            onClick={() => { setShowOtherDropdown(false); handleBankSelect(bank); }}
          >
            {bank}
          </li>
        ))}
      </ul>
    </div>
  )}
</div>
              </div>

              <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start">
                  <ShieldCheckIcon className="w-5 h-5 text-blue-600 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-blue-800 mb-2">Secure Connection</h4>
                    <p className="text-blue-700 text-sm">
                      We use bank-grade security to connect to your account. Your login credentials 
                      are encrypted and never stored on our servers.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Login Form */}
          {verificationStep === 'login' && (
            <div>
              <div className="flex items-center mb-6">
                <button
                  onClick={() => setVerificationStep('select')}
                  className="text-mifin-primary hover:text-blue-700 mr-4"
                >
                  ← Back
                </button>
                <h3 className="font-semibold text-mifin-heading-secondary flex items-center">
                  <BuildingLibraryIcon className="w-5 h-5 mr-2 text-mifin-primary" />
                  Login to {banks.find(b => b.id === selectedBank)?.name}
                </h3>
              </div>

              <div className="max-w-md mx-auto space-y-6">
                <div>
                  <label className="block font-medium mb-2" style={{ fontSize: '14px', color: '#000', lineHeight: '24px' }}>
                    Username / Customer ID
                  </label>
                  <input
                    type="text"
                    value={credentials.username}
                    onChange={(e) => setCredentials(prev => ({ ...prev, username: e.target.value }))}
                    className="w-full px-mifin-input-x py-mifin-input-y border border-mifin-input-border rounded-mifin text-mifin-input text-mifin-content bg-white focus:outline-none focus:ring-2 focus:ring-mifin-primary"
                    placeholder="Enter your username"
                  />
                </div>

                <div>
                  <label className="block font-medium mb-2" style={{ fontSize: '14px', color: '#000', lineHeight: '24px' }}>
                    Password
                  </label>
                  <input
                    type="password"
                    value={credentials.password}
                    onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                    className="w-full px-mifin-input-x py-mifin-input-y border border-mifin-input-border rounded-mifin text-mifin-input text-mifin-content bg-white focus:outline-none focus:ring-2 focus:ring-mifin-primary"
                    placeholder="Enter your password"
                  />
                </div>

                <button
                  onClick={handleLogin}
                  className="w-full text-white font-medium py-3 rounded-mifin transition-colors hover:bg-blue-700"
                  style={{ backgroundColor: '#2F4CDD' }}
                >
                  Secure Login
                </button>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-yellow-800 text-sm">
                    <strong>Note:</strong> We&apos;ll send an OTP to your registered mobile number for additional security.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* OTP Verification */}
          {verificationStep === 'otp' && (
            <div>
              <h3 className="font-semibold text-mifin-heading-secondary mb-6 text-center">
                OTP Verification
              </h3>

              <div className="max-w-md mx-auto space-y-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                  <p className="text-blue-800 text-sm">
                    We&apos;ve sent a 6-digit OTP to your registered mobile number with {banks.find(b => b.id === selectedBank)?.name}
                  </p>
                </div>

                <div>
                  <label className="block font-medium mb-2 text-center" style={{ fontSize: '14px', color: '#000', lineHeight: '24px' }}>
                    Enter OTP
                  </label>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    maxLength={6}
                    className="w-full px-mifin-input-x py-mifin-input-y border border-mifin-input-border rounded-mifin text-mifin-input text-mifin-content bg-white focus:outline-none focus:ring-2 focus:ring-mifin-primary text-center text-lg tracking-widest"
                    placeholder="000000"
                  />
                </div>

                <button
                  onClick={handleOtpVerification}
                  className="w-full text-white font-medium py-3 rounded-mifin transition-colors hover:bg-blue-700"
                  style={{ backgroundColor: '#2F4CDD' }}
                >
                  Verify & Connect
                </button>

                <div className="flex justify-between items-center text-sm">
                  <span className="text-mifin-content">
                    {otpTimer > 0 ? `Resend OTP in ${otpTimer}s` : 'OTP expired'}
                  </span>
                  {otpTimer === 0 && (
                    <button
                      onClick={resendOtp}
                      className="text-mifin-primary hover:underline font-medium"
                    >
                      Resend OTP
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Processing */}
          {verificationStep === 'processing' && (
            <div className="text-center space-y-6">
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-mifin-primary border-t-transparent mr-4"></div>
                <div>
                  <h3 className="font-semibold text-mifin-heading-secondary">
                    Connecting to Your Bank
                  </h3>
                  <p className="text-mifin-content text-sm">
                    Securely extracting your account information...
                  </p>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center justify-center text-blue-800">
                  <ClockIcon className="w-5 h-5 mr-2" />
                  <span className="text-sm">This may take a few moments</span>
                </div>
              </div>
            </div>
          )}

          {/* Success */}
          {verificationStep === 'success' && extractedData && (
            <div className="space-y-6">
              <div className="text-center">
                <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="font-semibold text-green-800 text-xl mb-2">
                  Bank Account Verified Successfully!
                </h3>
                <p className="text-green-700">
                  We&apos;ve securely extracted your account information
                </p>
              </div>

              {/* Account Summary */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <h4 className="font-semibold text-green-800 mb-4">Account Summary</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-green-700">Account Number:</span>
                      <span className="font-medium text-green-800">{extractedData.accountNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-green-700">Bank:</span>
                      <span className="font-medium text-green-800">{extractedData.bankName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-green-700">Account Type:</span>
                      <span className="font-medium text-green-800">{extractedData.accountType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-green-700">IFSC Code:</span>
                      <span className="font-medium text-green-800">{extractedData.ifscCode}</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-green-700">Current Balance:</span>
                      <span className="font-medium text-green-800">₹{extractedData.balance.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-green-700">Average Balance:</span>
                      <span className="font-medium text-green-800">₹{extractedData.averageMonthlyBalance.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-green-700">Salary Credits:</span>
                      <span className="font-medium text-green-800">{extractedData.salaryCredits} in 6 months</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-green-700">Last Transaction:</span>
                      <span className="font-medium text-green-800">{extractedData.lastTransactionDate}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Financial Health Indicators */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                  <BanknotesIcon className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="text-lg font-semibold text-green-800">Excellent</div>
                  <div className="text-sm text-green-700">Account Health</div>
                </div>
                <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                  <CreditCardIcon className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-lg font-semibold text-blue-800">Regular</div>
                  <div className="text-sm text-blue-700">Salary Credits</div>
                </div>
                <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                  <CheckCircleIcon className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="text-lg font-semibold text-green-800">Stable</div>
                  <div className="text-sm text-green-700">Financial Pattern</div>
                </div>
              </div>
            </div>
          )}

          {/* Failed */}
          {verificationStep === 'failed' && (
            <div className="text-center space-y-6">
              <ExclamationCircleIcon className="w-16 h-16 text-red-500 mx-auto" />
              <div>
                <h3 className="font-semibold text-red-800 text-xl mb-2">
                  Verification Failed
                </h3>
                <p className="text-red-700">
                  We couldn&apos;t connect to your bank account. Please try again.
                </p>
              </div>
              <button
                onClick={() => setVerificationStep('select')}
                className="text-white px-6 py-3 rounded-mifin font-medium transition-colors hover:bg-blue-700"
                style={{ backgroundColor: '#2F4CDD' }}
              >
                Try Again
              </button>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between mt-8">
          <button
            onClick={onPrev}
            className="bg-white border border-mifin-primary text-mifin-primary font-poppins font-medium text-mifin-button px-mifin-button-x py-mifin-button-y rounded-mifin hover:bg-gray-50 transition-colors"
          >
            ← Back
          </button>
          <button
            onClick={handleSubmit}
            disabled={verificationStep !== 'success'}
            className="text-white font-poppins font-medium text-mifin-button px-mifin-button-x py-mifin-button-y rounded-mifin transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
            style={{ backgroundColor: '#2F4CDD' }}
          >
            Next →
          </button>
        </div>
      </motion.div>
    </div>
  );
}
