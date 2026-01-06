import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  CpuChipIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  DocumentArrowDownIcon,
  ArrowPathIcon,
  ChartBarIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';
import { LoanApplicationData } from '@/app/loan/page';

interface AIRiskCheckStepProps {
  data: LoanApplicationData;
  onPrev: () => void;
  onUpdate: (data: Partial<LoanApplicationData>) => void;
}

interface RiskAssessment {
  score: number;
  status: 'approved' | 'rejected' | 'pending';
  reasons: string[];
  loanAmount: number;
  interestRate: number;
  tenure: number;
  monthlyEMI: number;
  processingFee: number;
  riskFactors: {
    category: string;
    score: number;
    weight: number;
    status: 'good' | 'average' | 'poor';
  }[];
}

type AssessmentStep = 'processing' | 'completed';

export default function AIRiskCheckStep({ data, onPrev, onUpdate }: AIRiskCheckStepProps) {
  const [assessmentStep, setAssessmentStep] = useState<AssessmentStep>('processing');
  const [riskAssessment, setRiskAssessment] = useState<RiskAssessment | null>(null);
  const [processingProgress, setProcessingProgress] = useState(0);

  useEffect(() => {
    // Start AI risk assessment
    performRiskAssessment();
  }, );

  const performRiskAssessment = async () => {
    // Simulate AI processing with progress updates
    const progressSteps = [
      'Analyzing personal information...',
      'Evaluating KYC documents...',
      'Processing income verification...',
      'Assessing bank account history...',
      'Reviewing credit bureau report...',
      'Running AI risk models...',
      'Calculating loan eligibility...',
      'Finalizing assessment...'
    ];

    for (let i = 0; i < progressSteps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setProcessingProgress(((i + 1) / progressSteps.length) * 100);
    }

    // Generate mock risk assessment based on collected data
    const creditScore = data.creditScore || 720;
    const monthlySalary = data.incomeProof.monthlySalary || 75000;
    const bankBalance = data.bankDetails.balance || 200000;

    // AI Risk Calculation Logic
    let riskScore = 0;
    let status: 'approved' | 'rejected' | 'pending' = 'pending';
    const reasons: string[] = [];

    // Credit Score Factor (40% weight)
    const creditFactor = creditScore >= 750 ? 40 : creditScore >= 700 ? 35 : creditScore >= 650 ? 25 : 15;
    riskScore += creditFactor;

    // Income Factor (30% weight)
    const incomeFactor = monthlySalary >= 100000 ? 30 : monthlySalary >= 75000 ? 25 : monthlySalary >= 50000 ? 20 : 15;
    riskScore += incomeFactor;

    // Bank Balance Factor (20% weight)
    const balanceFactor = bankBalance >= 500000 ? 20 : bankBalance >= 200000 ? 15 : bankBalance >= 100000 ? 10 : 5;
    riskScore += balanceFactor;

    // Document Verification Factor (10% weight)
    const docFactor = data.verification.panVerified && data.verification.aadhaarVerified && data.verification.faceMatchVerified ? 10 : 5;
    riskScore += docFactor;

    // Determine status and loan terms
    if (riskScore >= 80) {
      status = 'approved';
      reasons.push('Excellent credit profile');
      reasons.push('Strong income verification');
      reasons.push('Good banking relationship');
    } else if (riskScore >= 60) {
      status = 'approved';
      reasons.push('Good credit profile with minor concerns');
      reasons.push('Adequate income verification');
    } else {
      status = 'rejected';
      reasons.push('Credit score below minimum threshold');
      reasons.push('Insufficient income documentation');
      reasons.push('High risk profile detected');
    }

    const loanAmount = status === 'approved' ? Math.min(monthlySalary * 60, 500000) : 0;
    const interestRate = status === 'approved' ? (riskScore >= 80 ? 10.5 : 12.5) : 0;
    const tenure = 36; // 3 years
    const monthlyEMI = status === 'approved' ? calculateEMI(loanAmount, interestRate, tenure) : 0;

    const mockAssessment: RiskAssessment = {
      score: riskScore,
      status,
      reasons,
      loanAmount,
      interestRate,
      tenure,
      monthlyEMI,
      processingFee: loanAmount * 0.02, // 2% processing fee
      riskFactors: [
        {
          category: 'Credit History',
          score: creditScore,
          weight: 40,
          status: creditScore >= 750 ? 'good' : creditScore >= 650 ? 'average' : 'poor'
        },
        {
          category: 'Income Stability',
          score: monthlySalary,
          weight: 30,
          status: monthlySalary >= 75000 ? 'good' : monthlySalary >= 50000 ? 'average' : 'poor'
        },
        {
          category: 'Banking Relationship',
          score: bankBalance,
          weight: 20,
          status: bankBalance >= 200000 ? 'good' : bankBalance >= 100000 ? 'average' : 'poor'
        },
        {
          category: 'Document Verification',
          score: docFactor * 10,
          weight: 10,
          status: docFactor === 10 ? 'good' : 'average'
        }
      ]
    };

    setRiskAssessment(mockAssessment);
    setAssessmentStep('completed');

    onUpdate({
      riskAssessment: {
        score: riskScore,
        status,
        reasons
      }
    });
  };
  
  const calculateEMI = (principal: number, rate: number, tenure: number): number => {
    const monthlyRate = rate / (12 * 100);
    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / 
                (Math.pow(1 + monthlyRate, tenure) - 1);
    return Math.round(emi);
  };

  const downloadReport = () => {
    // Mock report download
    const reportData = {
      applicantName: data.personalDetails.fullName,
      applicationDate: new Date().toLocaleDateString(),
      riskScore: riskAssessment?.score,
      status: riskAssessment?.status,
      loanAmount: riskAssessment?.loanAmount,
      interestRate: riskAssessment?.interestRate
    };
    
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'loan-assessment-report.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const restartApplication = () => {
    if (confirm('Are you sure you want to restart the application? All data will be lost.')) {
      window.location.reload();
    }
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
            AI Risk Assessment
          </h2>
          <p className="text-mifin-content">
            Our AI is analyzing your application and determining loan eligibility
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8">
          {/* Processing */}
          {assessmentStep === 'processing' && (
            <div className="text-center space-y-6">
              <div className="flex items-center justify-center mb-6">
                <div className="relative">
                  <CpuChipIcon className="w-16 h-16 text-mifin-primary animate-pulse" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-8 h-8 border-4 border-mifin-primary border-t-transparent rounded-full animate-spin"></div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-mifin-heading-secondary text-xl mb-2">
                  AI Processing Your Application
                </h3>
                <p className="text-mifin-content">
                  Our advanced AI models are analyzing your data across multiple parameters
                </p>
              </div>

              {/* Progress Bar */}
              <div className="max-w-md mx-auto">
                <div className="flex justify-between text-sm text-mifin-content mb-2">
                  <span>Progress</span>
                  <span>{Math.round(processingProgress)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <motion.div
                    className="bg-gradient-to-r from-mifin-primary to-blue-600 h-3 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${processingProgress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              {/* Processing Steps */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h4 className="font-semibold text-blue-800 mb-4">AI Analysis in Progress:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-blue-700 text-sm">
                  <div className="flex items-center">
                    <CheckCircleIcon className="w-4 h-4 mr-2 text-green-600" />
                    <span>Personal Information ✓</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircleIcon className="w-4 h-4 mr-2 text-green-600" />
                    <span>KYC Documents ✓</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircleIcon className="w-4 h-4 mr-2 text-green-600" />
                    <span>Income Verification ✓</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircleIcon className="w-4 h-4 mr-2 text-green-600" />
                    <span>Bank Analysis ✓</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircleIcon className="w-4 h-4 mr-2 text-green-600" />
                    <span>Credit Bureau Check ✓</span>
                  </div>
                  <div className="flex items-center">
                    {processingProgress >= 90 ? (
                      <CheckCircleIcon className="w-4 h-4 mr-2 text-green-600" />
                    ) : (
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent mr-2"></div>
                    )}
                    <span>Risk Modeling {processingProgress >= 90 ? '✓' : '...'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Completed Assessment */}
          {assessmentStep === 'completed' && riskAssessment && (
            <div className="space-y-8">
              {/* Status Header */}
              <div className="text-center">
                {riskAssessment.status === 'approved' ? (
                  <div>
                    <CheckCircleIcon className="w-20 h-20 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-green-800 mb-2">
                      🎉 Congratulations! Loan Approved
                    </h3>
                    <p className="text-green-700">
                      Your loan application has been approved based on our AI assessment
                    </p>
                  </div>
                ) : (
                  <div>
                    <XCircleIcon className="w-16 h-16 sm:w-20 sm:h-20 text-red-500 mx-auto mb-4" />
                    <h3 className="text-xl sm:text-2xl font-bold text-red-800 mb-2">
                      Application Not Approved
                    </h3>
                    <p className="text-sm sm:text-base text-red-700">
                      Unfortunately, your application doesn@apos;t meet our current criteria
                    </p>
                  </div>
                )}
              </div>

              {/* Risk Score Display */}
              <div className={`border-2 rounded-lg p-4 sm:p-6 text-center ${
                riskAssessment.score >= 80 ? 'bg-green-50 border-green-300' :
                riskAssessment.score >= 60 ? 'bg-blue-50 border-blue-300' :
                'bg-red-50 border-red-300'
              }`}>
                <h4 className="text-base sm:text-lg font-semibold text-gray-700 mb-2">AI Risk Score</h4>
                <div className={`text-3xl sm:text-5xl font-bold mb-2 ${
                  riskAssessment.score >= 80 ? 'text-green-600' :
                  riskAssessment.score >= 60 ? 'text-blue-600' :
                  'text-red-600'
                }`}>
                  {riskAssessment.score}/100
                </div>
                <div className={`text-base sm:text-lg font-semibold ${
                  riskAssessment.score >= 80 ? 'text-green-700' :
                  riskAssessment.score >= 60 ? 'text-blue-700' :
                  'text-red-700'
                }`}>
                  {riskAssessment.score >= 80 ? 'Low Risk' :
                   riskAssessment.score >= 60 ? 'Medium Risk' : 'High Risk'}
                </div>
              </div>

              {/* Loan Details (if approved) */}
              {riskAssessment.status === 'approved' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <h4 className="font-semibold text-green-800 mb-4 flex items-center">
                    <CheckCircleIcon className="w-5 h-5 mr-2" />
                    Your Loan Offer
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="text-center p-4 bg-white rounded-lg">
                        <div className="text-2xl font-bold text-green-600">
                          ₹{riskAssessment.loanAmount.toLocaleString()}
                        </div>
                        <div className="text-sm text-green-700">Loan Amount</div>
                      </div>
                      <div className="text-center p-4 bg-white rounded-lg">
                        <div className="text-2xl font-bold text-green-600">
                          {riskAssessment.interestRate}%
                        </div>
                        <div className="text-sm text-green-700">Interest Rate (Per Annum)</div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="text-center p-4 bg-white rounded-lg">
                        <div className="text-2xl font-bold text-green-600">
                          ₹{riskAssessment.monthlyEMI.toLocaleString()}
                        </div>
                        <div className="text-sm text-green-700">Monthly EMI</div>
                      </div>
                      <div className="text-center p-4 bg-white rounded-lg">
                        <div className="text-2xl font-bold text-green-600">
                          {riskAssessment.tenure} Months
                        </div>
                        <div className="text-sm text-green-700">Loan Tenure</div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 text-center text-sm text-green-700">
                    Processing Fee: ₹{riskAssessment.processingFee.toLocaleString()} (2% of loan amount)
                  </div>
                </div>
              )}

              {/* Risk Factor Analysis */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h4 className="font-semibold text-mifin-heading-secondary mb-4 flex items-center">
                  <ChartBarIcon className="w-5 h-5 mr-2 text-mifin-primary" />
                  Risk Factor Analysis
                </h4>
                <div className="space-y-4">
                  {riskAssessment.riskFactors.map((factor, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <div className={`w-3 h-3 rounded-full mr-3 ${
                          factor.status === 'good' ? 'bg-green-500' :
                          factor.status === 'average' ? 'bg-yellow-500' : 'bg-red-500'
                        }`}></div>
                        <div>
                          <div className="font-medium text-mifin-heading-secondary">
                            {factor.category}
                          </div>
                          <div className="text-sm text-mifin-content">
                            Weight: {factor.weight}%
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`font-semibold ${
                          factor.status === 'good' ? 'text-green-600' :
                          factor.status === 'average' ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {factor.status.toUpperCase()}
                        </div>
                        <div className="text-sm text-mifin-content">
                          Score: {typeof factor.score === 'number' && factor.score > 1000 ? 
                            factor.score.toLocaleString() : factor.score}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Assessment Reasons */}
              <div className={`border rounded-lg p-6 ${
                riskAssessment.status === 'approved' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
              }`}>
                <h4 className={`font-semibold mb-4 flex items-center ${
                  riskAssessment.status === 'approved' ? 'text-green-800' : 'text-red-800'
                }`}>
                  {riskAssessment.status === 'approved' ? (
                    <CheckCircleIcon className="w-5 h-5 mr-2" />
                  ) : (
                    <ExclamationTriangleIcon className="w-5 h-5 mr-2" />
                  )}
                  Assessment Summary
                </h4>
                <ul className={`space-y-2 text-sm ${
                  riskAssessment.status === 'approved' ? 'text-green-700' : 'text-red-700'
                }`}>
                  {riskAssessment.reasons.map((reason, index) => (
                    <li key={index} className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={downloadReport}
                  className="text-white font-medium px-6 py-3 rounded-mifin transition-colors flex items-center justify-center hover:bg-blue-700"
                  style={{ backgroundColor: '#2F4CDD' }}
                >
                  <DocumentArrowDownIcon className="w-5 h-5 mr-2" />
                  Download Assessment Report
                </button>
                
                {riskAssessment.status === 'approved' ? (
                  <button
                    onClick={() => alert('Proceeding to loan disbursement process...')}
                    className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-3 rounded-mifin transition-colors flex items-center justify-center"
                  >
                    <ShieldCheckIcon className="w-5 h-5 mr-2" />
                    Accept Loan Offer
                  </button>
                ) : (
                  <button
                    onClick={restartApplication}
                    className="bg-gray-600 hover:bg-gray-700 text-white font-medium px-6 py-3 rounded-mifin transition-colors flex items-center justify-center"
                  >
                    <ArrowPathIcon className="w-5 h-5 mr-2" />
                    Start New Application
                  </button>
                )}
              </div>

              {/* Next Steps */}
              {riskAssessment.status === 'approved' && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h4 className="font-semibold text-blue-800 mb-3">Next Steps:</h4>
                  <ol className="text-blue-700 text-sm space-y-2">
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold">1.</span>
                      <span>Review and accept the loan offer</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold">2.</span>
                      <span>Complete final documentation</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold">3.</span>
                      <span>Loan amount will be disbursed to your account within 24 hours</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold">4.</span>
                      <span>First EMI will be auto-debited next month</span>
                    </li>
                  </ol>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Back Button */}
        <div className="flex justify-start mt-8">
          <button
            onClick={onPrev}
            className="bg-white border border-mifin-primary text-mifin-primary font-poppins font-medium text-mifin-button px-mifin-button-x py-mifin-button-y rounded-mifin hover:bg-gray-50 transition-colors"
          >
            ← Back
          </button>
        </div>
      </motion.div>
    </div>
  );
}
