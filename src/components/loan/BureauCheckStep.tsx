import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheckIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  DocumentTextIcon,
  ChartBarIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import { LoanApplicationData } from '@/app/loan/page';

interface BureauCheckStepProps {
  data: LoanApplicationData;
  onNext: () => void;
  onPrev: () => void;
  onUpdate: (data: Partial<LoanApplicationData>) => void;
}

interface CreditReport {
  score: number;
  grade: string;
  reportDate: string;
  totalAccounts: number;
  activeAccounts: number;
  closedAccounts: number;
  totalCreditLimit: number;
  creditUtilization: number;
  paymentHistory: string;
  creditAge: string;
  recentInquiries: number;
  defaultedLoans: number;
  overdueAmount: number;
}

type CheckStep = 'consent' | 'processing' | 'success' | 'failed';

export default function BureauCheckStep({ onNext, onPrev, onUpdate }: BureauCheckStepProps) {
  const [checkStep, setCheckStep] = useState<CheckStep>('consent');
  const [consentGiven, setConsentGiven] = useState(false);
  const [creditReport, setCreditReport] = useState<CreditReport | null>(null);

  const handleConsentSubmit = async () => {
    if (!consentGiven) {
      alert('Please provide consent to check your credit bureau report');
      return;
    }

    setCheckStep('processing');

    // Simulate bureau check delay
    await new Promise(resolve => setTimeout(resolve, 4000));

    // Mock credit report data
    const mockCreditScore = Math.floor(Math.random() * 200) + 650; // 650-850
    const mockReport: CreditReport = {
      score: mockCreditScore,
      grade: mockCreditScore >= 750 ? 'Excellent' : mockCreditScore >= 700 ? 'Good' : mockCreditScore >= 650 ? 'Fair' : 'Poor',
      reportDate: new Date().toLocaleDateString(),
      totalAccounts: 8,
      activeAccounts: 5,
      closedAccounts: 3,
      totalCreditLimit: 850000,
      creditUtilization: 35,
      paymentHistory: '96%',
      creditAge: '4 years 8 months',
      recentInquiries: 2,
      defaultedLoans: mockCreditScore < 650 ? 1 : 0,
      overdueAmount: mockCreditScore < 650 ? 25000 : 0
    };

    setCreditReport(mockReport);
    setCheckStep('success');

    onUpdate({
      creditScore: mockCreditScore
    });
  };

  const handleSubmit = () => {
    if (checkStep !== 'success') {
      alert('Please complete credit bureau check first');
      return;
    }
    onNext();
  };

  const getScoreColor = (score: number) => {
    if (score >= 750) return 'text-green-600';
    if (score >= 700) return 'text-blue-600';
    if (score >= 650) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 750) return 'bg-green-100 border-green-300';
    if (score >= 700) return 'bg-blue-100 border-blue-300';
    if (score >= 650) return 'bg-yellow-100 border-yellow-300';
    return 'bg-red-100 border-red-300';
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
            Credit Bureau Check
          </h2>
          <p className="text-mifin-content">
            We need to check your credit score and history to assess your loan eligibility
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8">
          {/* Consent Form */}
          {checkStep === 'consent' && (
            <div className="space-y-6">
              <div className="text-center">
                <ShieldCheckIcon className="w-16 h-16 text-mifin-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-mifin-heading-secondary mb-4">
                  Credit Bureau Authorization
                </h3>
                <p className="text-mifin-content max-w-2xl mx-auto">
                  To process your loan application, we need to check your credit score and history 
                  from authorized credit bureaus (CIBIL, Experian, Equifax, CRIF).
                </p>
              </div>

              {/* What we check */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h4 className="font-semibold text-blue-800 mb-4">What we&apos;ll check:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-blue-700 text-sm">
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <CheckCircleIcon className="w-4 h-4 mr-2" />
                      <span>Credit Score (CIBIL Score)</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircleIcon className="w-4 h-4 mr-2" />
                      <span>Payment History</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircleIcon className="w-4 h-4 mr-2" />
                      <span>Credit Utilization</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircleIcon className="w-4 h-4 mr-2" />
                      <span>Active Loan Accounts</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <CheckCircleIcon className="w-4 h-4 mr-2" />
                      <span>Credit History Length</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircleIcon className="w-4 h-4 mr-2" />
                      <span>Recent Credit Inquiries</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircleIcon className="w-4 h-4 mr-2" />
                      <span>Defaulted Accounts</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircleIcon className="w-4 h-4 mr-2" />
                      <span>Credit Mix</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Consent Checkbox */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6">
                  <label className="flex items-start space-x-3 cursor-pointer">
                  
                    <div className="flex items-start space-x-2 text-xs sm:text-sm text-mifin-content"> 
                      <input
                      type="checkbox"
                      checked={consentGiven}
                      onChange={(e) => setConsentGiven(e.target.checked)}
                      className="checkbox text-mifin-primary border-gray-300 rounded focus:ring-mifin-primary "
                    />
                    <div className="text-justify">

                      <strong className="text-mifin-heading-secondary">I hereby authorize </strong>
                      MiFin and its representatives to access my credit information from Credit Companies (CICs) 
                      including but not limited to CIBIL, Experian, Equifax, and CRIF High Mark for the purpose 
                      of processing my application. I understand that this information will be used solely 
                      for credit assessment and will be handled as per the company&apos;s privacy policy.
                    </div>
                    </div>
                  </label>
                </div>



              {/* Important Notes */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start">
                  <ExclamationTriangleIcon className="w-5 h-5 text-yellow-600 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-yellow-800 mb-2">Important Notes:</h4>
                    <ul className="text-yellow-700 text-sm space-y-1">
                      <li>• This will be recorded as a &quot;hard inquiry&quot; on your credit report</li>
                      <li>• Your credit score may temporarily decrease by 1-5 points</li>
                      <li>• The inquiry will remain on your report for 2 years</li>
                      <li>• We comply with RBI guidelines for credit information access</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <button
                  onClick={handleConsentSubmit}
                  disabled={!consentGiven}
                  className="text-white font-medium px-8 py-3 rounded-mifin transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
                  style={{ backgroundColor: '#2F4CDD' }}
                >
                  Authorize Credit Check
                </button>
              </div>
            </div>
          )}

          {/* Processing */}
          {checkStep === 'processing' && (
            <div className="text-center space-y-6">
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-mifin-primary border-t-transparent mr-4"></div>
                <div>
                  <h3 className="font-semibold text-mifin-heading-secondary">
                    Fetching Your Credit Report
                  </h3>
                  <p className="text-mifin-content text-sm">
                    Connecting to credit bureaus and analyzing your credit history...
                  </p>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center justify-center text-blue-800">
                  <ClockIcon className="w-5 h-5 mr-2" />
                  <span className="text-sm">This usually takes 30-60 seconds</span>
                </div>
              </div>

              <div className="max-w-md mx-auto">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-mifin-content">Connecting to CIBIL...</span>
                    <CheckCircleIcon className="w-4 h-4 text-green-500" />
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-mifin-content">Fetching credit score...</span>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-mifin-primary border-t-transparent"></div>
                  </div>
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>Analyzing credit history...</span>
                    <ClockIcon className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Success - Credit Report */}
          {checkStep === 'success' && creditReport && (
            <div className="space-y-6">
              <div className="text-center">
                <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="font-semibold text-green-800 text-xl mb-2">
                  Credit Report Retrieved Successfully!
                </h3>
                <p className="text-green-700">
                  Your credit information has been analyzed
                </p>
              </div>

              {/* Credit Score Display */}
              <div className={`border-2 rounded-lg p-8 text-center ${getScoreBgColor(creditReport.score)}`}>
                <h4 className="text-lg font-semibold text-gray-700 mb-2">Your Credit Score</h4>
                <div className={`text-6xl font-bold mb-2 ${getScoreColor(creditReport.score)}`}>
                  {creditReport.score}
                </div>
                <div className={`text-xl font-semibold ${getScoreColor(creditReport.score)}`}>
                  {creditReport.grade}
                </div>
                <div className="text-sm text-gray-600 mt-2">
                  Report Date: {creditReport.reportDate}
                </div>
              </div>

              {/* Credit Score Gauge */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-mifin-heading-secondary mb-4 text-center">
                  Credit Score Range
                </h4>
                <div className="relative">
                  <div className="flex justify-between text-xs text-gray-500 mb-2">
                    <span>300</span>
                    <span>500</span>
                    <span>650</span>
                    <span>750</span>
                    <span>900</span>
                  </div>
                  <div className="w-full bg-gradient-to-r from-red-400 via-yellow-400 via-blue-400 to-green-400 h-4 rounded-full relative">
                    <div 
                      className="absolute top-0 w-2 h-6 bg-black rounded transform -translate-x-1 -translate-y-1"
                      style={{ left: `${((creditReport.score - 300) / 600) * 100}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-600 mt-2">
                    <span>Poor</span>
                    <span>Fair</span>
                    <span>Good</span>
                    <span>Excellent</span>
                  </div>
                </div>
              </div>

              {/* Detailed Credit Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h4 className="font-semibold text-mifin-heading-secondary mb-4 flex items-center">
                    <ChartBarIcon className="w-5 h-5 mr-2 text-mifin-primary" />
                    Account Summary
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-mifin-content">Total Accounts:</span>
                      <span className="font-medium">{creditReport.totalAccounts}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-mifin-content">Active Accounts:</span>
                      <span className="font-medium">{creditReport.activeAccounts}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-mifin-content">Closed Accounts:</span>
                      <span className="font-medium">{creditReport.closedAccounts}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-mifin-content">Total Credit Limit:</span>
                      <span className="font-medium">₹{creditReport.totalCreditLimit.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h4 className="font-semibold text-mifin-heading-secondary mb-4 flex items-center">
                    <DocumentTextIcon className="w-5 h-5 mr-2 text-mifin-primary" />
                    Credit Behavior
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-mifin-content">Payment History:</span>
                      <span className="font-medium text-green-600">{creditReport.paymentHistory}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-mifin-content">Credit Utilization:</span>
                      <span className="font-medium">{creditReport.creditUtilization}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-mifin-content">Credit Age:</span>
                      <span className="font-medium">{creditReport.creditAge}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-mifin-content">Recent Inquiries:</span>
                      <span className="font-medium">{creditReport.recentInquiries}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Risk Factors */}
              {(creditReport.defaultedLoans > 0 || creditReport.overdueAmount > 0) && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                  <div className="flex items-center text-red-800 mb-3">
                    <ExclamationTriangleIcon className="w-5 h-5 mr-2" />
                    <span className="font-semibold">Risk Factors Identified</span>
                  </div>
                  <div className="space-y-2 text-red-700 text-sm">
                    {creditReport.defaultedLoans > 0 && (
                      <div>• {creditReport.defaultedLoans} defaulted loan(s) found</div>
                    )}
                    {creditReport.overdueAmount > 0 && (
                      <div>• Outstanding overdue amount: ₹{creditReport.overdueAmount.toLocaleString()}</div>
                    )}
                  </div>
                </div>
              )}

              {/* Positive Factors */}
              {creditReport.score >= 700 && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <div className="flex items-center text-green-800 mb-3">
                    <CheckCircleIcon className="w-5 h-5 mr-2" />
                    <span className="font-semibold">Positive Credit Factors</span>
                  </div>
                  <div className="space-y-2 text-green-700 text-sm">
                    <div>• Excellent payment history ({creditReport.paymentHistory})</div>
                    <div>• Good credit score ({creditReport.score})</div>
                    <div>• Established credit history ({creditReport.creditAge})</div>
                    {creditReport.defaultedLoans === 0 && <div>• No defaulted accounts</div>}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Failed */}
          {checkStep === 'failed' && (
            <div className="text-center space-y-6">
              <ExclamationTriangleIcon className="w-16 h-16 text-red-500 mx-auto" />
              <div>
                <h3 className="font-semibold text-red-800 text-xl mb-2">
                  Credit Check Failed
                </h3>
                <p className="text-red-700">
                  We couldn&apos;t retrieve your credit report. Please try again.
                </p>
              </div>
              <button
                onClick={() => setCheckStep('consent')}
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
            disabled={checkStep !== 'success'}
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
