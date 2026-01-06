import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { 
  DocumentTextIcon,
  BanknotesIcon,
  BuildingOfficeIcon,
  CloudArrowUpIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XMarkIcon,
  EyeIcon
} from '@heroicons/react/24/outline';

interface IncomeProof {
  salarySlips?: File[];
  bankStatements?: File[];
  employerName?: string;
  monthlySalary?: number;
}

interface IncomeProofStepProps {
  data: IncomeProof;
  onNext: () => void;
  onPrev: () => void;
  onUpdate: (data: IncomeProof) => void;
}

type SalaryExtractedData = {
  employerName: string;
  employeeId: string;
  monthlySalary: number;
  salaryMonth: string;
  deductions: number;
  netSalary: number;
};

type BankExtractedData = {
  accountNumber: string;
  bankName: string;
  averageBalance: number;
  lastTransactionDate: string;
  salaryCredits: number;
};

type ExtractedData =
  | { type: 'salary'; data: SalaryExtractedData }
  | { type: 'bank'; data: BankExtractedData }
  | null;

interface DocumentUpload {
  file: File;
  preview: string | null;
  extractedData: ExtractedData;
  status: 'uploading' | 'processing' | 'success' | 'error';
  anomalies: string[];
}

export default function IncomeProofStep({ data, onNext, onPrev, onUpdate }: IncomeProofStepProps) {
  const [section, setSection] = useState<'salary' | 'bank'>('salary');
  const [salarySlips, setSalarySlips] = useState<DocumentUpload[]>([]);
  const [bankStatements, setBankStatements] = useState<DocumentUpload[]>([]);
  const [extractedInfo, setExtractedInfo] = useState({
    employerName: data.employerName || '',
    monthlySalary: data.monthlySalary || 0,
    averageBalance: 0,
    lastSalaryDate: '',
    workExperience: ''
  });
  const [dragOver, setDragOver] = useState<string | null>(null);

  const processDocument = async (file: File, type: 'salary' | 'bank'): Promise<DocumentUpload> => {
    const preview = file.type.startsWith('image/') ? URL.createObjectURL(file) : null;
    
    let extractedData: ExtractedData = null;
    if (type === 'salary') {
      extractedData = {
        type: 'salary',
        data: {
          employerName: 'Tech Solutions Pvt Ltd',
          employeeId: 'EMP001234',
          monthlySalary: 75000,
          salaryMonth: 'December 2024',
          deductions: 15000,
          netSalary: 60000
        }
      };
    } else {
      extractedData = {
        type: 'bank',
        data: {
          accountNumber: '****1234',
          bankName: 'HDFC Bank',
          averageBalance: 125000,
          lastTransactionDate: '2024-12-25',
          salaryCredits: 3
        }
      };
    }

    // Simulate upload
    await new Promise(resolve => setTimeout(resolve, 1000));
    // Simulate OCR processing
    await new Promise(resolve => setTimeout(resolve, 2500));

    // Mock anomaly detection
    const anomalies = Math.random() > 0.8 ? ['Document date is older than 3 months'] : [];

    return {
      file,
      preview,
      extractedData,
      status: 'success',
      anomalies
    };
  };

  const handleDragOver = useCallback((e: React.DragEvent, type: string) => {
    e.preventDefault();
    setDragOver(type);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(null);
  }, []);

  const handleDrop = useCallback(async (e: React.DragEvent, type: 'salary' | 'bank') => {
    e.preventDefault();
    setDragOver(null);

    const files = Array.from(e.dataTransfer.files);
    
    for (const file of files) {
      if (file.type === 'application/pdf' || file.type.startsWith('image/')) {
        const upload = await processDocument(file, type);
        
        if (type === 'salary') {
          setSalarySlips(prev => [...prev, upload]);
          if (
            upload.extractedData !== null &&
            upload.extractedData.type === 'salary'
          ) {
            const data = upload.extractedData.data;
            setExtractedInfo(prev => ({
              ...prev,
              employerName: data.employerName ?? "",
              monthlySalary: data.monthlySalary ?? ""
            }));
          }
        } else {
          setBankStatements(prev => [...prev, upload]);
          const extracted = upload.extractedData;
          if (
            extracted !== null &&
            extracted.type === 'bank' &&
            extracted.data
          ) {
            setExtractedInfo(prev => ({
              ...prev,
              averageBalance: extracted.data.averageBalance
            }));
          }
        }
      }
    }
  }, []);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>, type: 'salary' | 'bank') => {
    const files = Array.from(e.target.files || []);
    
    for (const file of files) {
      const upload = await processDocument(file, type);
      
      if (type === 'salary') {
        setSalarySlips(prev => [...prev, upload]);
        const extracted = upload.extractedData;
        if (extracted && extracted.type === "salary") {
          setExtractedInfo(prev => ({
            ...prev,
            employerName: extracted.data.employerName ?? "",
            monthlySalary: extracted.data.monthlySalary ?? ""
          }));
        }
      } else {
        setBankStatements(prev => [...prev, upload]);
        if (
          upload.extractedData &&
          type === "bank" &&
          upload.extractedData.type === "bank"
        ) {
          const bankData = upload.extractedData.data;
          setExtractedInfo(prev => ({
            ...prev,
            averageBalance: bankData.averageBalance ?? 0
          }));
        }
      }
    }
  };

  const removeDocument = (index: number, type: 'salary' | 'bank') => {
    if (type === 'salary') {
      setSalarySlips(prev => prev.filter((_, i) => i !== index));
    } else {
      setBankStatements(prev => prev.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = () => {
    if (salarySlips.length === 0 || bankStatements.length === 0) {
      alert('Please upload at least one salary slip and one bank statement');
      return;
    }

    const hasProcessingDocs = [...salarySlips, ...bankStatements].some(doc => 
      doc.status === 'uploading' || doc.status === 'processing'
    );

    if (hasProcessingDocs) {
      alert('Please wait for all documents to finish processing');
      return;
    }

    onUpdate({
      salarySlips: salarySlips.map(s => s.file),
      bankStatements: bankStatements.map(b => b.file),
      employerName: extractedInfo.employerName,
      monthlySalary: extractedInfo.monthlySalary
    });
    onNext();
  };

  const renderUploadArea = (
    type: 'salary' | 'bank',
    documents: DocumentUpload[],
    title: string,
    icon: React.ComponentType<{ className?: string }>,

    description: string
  ) => {
    const Icon = icon;
    
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
        <h3 className="font-semibold text-sm sm:text-base text-mifin-heading-secondary mb-4 flex items-center">
          <Icon className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-mifin-primary" />
          {title}
        </h3>

        {/* Upload Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-4 sm:p-6 text-center mb-4 transition-colors ${
            dragOver === type
              ? 'border-mifin-primary bg-mifin-tab-active-bg'
              : 'border-gray-300 hover:border-mifin-primary hover:bg-gray-50'
          }`}
          onDragOver={(e) => handleDragOver(e, type)}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, type)}
        >
          <CloudArrowUpIcon className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400 mx-auto mb-2 sm:mb-3" />
          <p className="text-xs sm:text-sm text-mifin-content mb-2">
            <span className="hidden sm:inline">{description}</span>
            <span className="sm:hidden">Upload {title.toLowerCase()}</span>
          </p>
          <label 
            className="inline-block bg-white border-2 font-medium text-base px-6 py-3 rounded-lg transition-colors cursor-pointer"
            style={{ 
              borderColor: '#2F4CDD', 
              color: '#2F4CDD'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#2F4CDD';
              e.currentTarget.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'white';
              e.currentTarget.style.color = '#2F4CDD';
            }}
          >
            Browse Files
            <input
              type="file"
              className="hidden"
              accept="image/*,.pdf"
              multiple
              onChange={(e) => handleFileSelect(e, type)}
            />
          </label>
          <p className="text-xs text-gray-500 mt-2">
            Upload multiple files: PDF, JPG, PNG (Max 5MB each)
          </p>
        </div>

        {/* Uploaded Documents */}
        {documents.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-medium text-mifin-heading-secondary text-sm">
              Uploaded Documents ({documents.length})
            </h4>
            {documents.map((doc, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center flex-1">
                  <DocumentTextIcon className="w-6 h-6 text-mifin-primary mr-3" />
                  <div className="flex-1">
                    <p className="font-medium text-mifin-heading-secondary text-sm">
                      {doc.file.name}
                    </p>
                    <p className="text-xs text-mifin-content">
                      {(doc.file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {doc.status === 'uploading' && (
                    <div className="flex items-center text-mifin-primary text-sm">
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-mifin-primary border-t-transparent mr-2"></div>
                      Uploading...
                    </div>
                  )}
                  
                  {doc.status === 'processing' && (
                    <div className="flex items-center text-mifin-primary text-sm">
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-mifin-primary border-t-transparent mr-2"></div>
                      Processing...
                    </div>
                  )}
                  
                  {doc.status === 'success' && (
                    <CheckCircleIcon className="w-5 h-5 text-green-500" />
                  )}
                  
                  {doc.status === 'error' && (
                    <ExclamationTriangleIcon className="w-5 h-5 text-red-500" />
                  )}

                  {doc.preview && (
                    <button className="text-mifin-primary hover:text-blue-700 p-1">
                      <EyeIcon className="w-4 h-4" />
                    </button>
                  )}

                  <button
                    onClick={() => removeDocument(index, type)}
                    className="text-red-500 hover:text-red-700 p-1"
                  >
                    <XMarkIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-mifin-h1 text-mifin-heading-primary font-semibold mb-2">
            Income Verification
          </h2>
          <p className="text-mifin-content">
            Upload your salary slips and bank statements to verify your income
          </p>
        </div>

        {/* Sectioned Upload Areas */}
        <div className="flex flex-col gap-6 mb-8">
          {section === 'salary' && (
            <>
              {renderUploadArea(
                'salary',
                salarySlips,
                'Salary Slips',
                DocumentTextIcon,
                'Upload last 3 months salary slips'
              )}
              <div className="flex justify-end mt-4">
                <button
                  onClick={() => setSection('bank')}
                  disabled={salarySlips.length === 0}
                  className="text-white font-poppins font-medium text-mifin-button px-mifin-button-x py-mifin-button-y rounded-mifin transition-colors disabled:opacity-60 disabled:cursor-not-allowed hover:bg-blue-700"
                  style={{ backgroundColor: '#2F4CDD' }}
                >
                  Next →
                </button>
              </div>
            </>
          )}
          {section === 'bank' && (
            <>
              {renderUploadArea(
                'bank',
                bankStatements,
                'Bank Statements',
                BanknotesIcon,
                'Upload last 6 months bank statements'
              )}
              <div className="flex justify-end mt-4">
              {/* <button 
                  onClick={() => setSection('salary')}
                  className="bg-white border border-mifin-primary text-mifin-primary font-poppins font-medium text-mifin-button px-mifin-button-x py-mifin-button-y rounded-mifin hover:bg-gray-50 transition-colors"
                >
                  ← Back to Salary Slips
                </button> */}
                <button
                  onClick={handleSubmit}
                  disabled={bankStatements.length === 0}
                  className="text-white font-poppins font-medium text-mifin-button px-mifin-button-x py-mifin-button-y rounded-mifin transition-colors disabled:opacity-60 disabled:cursor-not-allowed hover:bg-blue-700"
                  style={{ backgroundColor: '#2F4CDD' }}
                >
                  Next →
                </button>
              </div>
            </>
          )}
        </div>

        {/* Extracted Information Summary */}
        {(extractedInfo.employerName || extractedInfo.monthlySalary > 0) && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
            <h3 className="font-semibold text-green-800 mb-4 flex items-center">
              <CheckCircleIcon className="w-5 h-5 mr-2" />
              Extracted Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {extractedInfo.employerName && (
                <div className="text-center">
                  <BuildingOfficeIcon className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="text-lg font-semibold text-green-800">
                    {extractedInfo.employerName}
                  </div>
                  <div className="text-sm text-green-700">Employer</div>
                </div>
              )}
              {extractedInfo.monthlySalary > 0 && (
                <div className="text-center">
                  <BanknotesIcon className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="text-lg font-semibold text-green-800">
                    ₹{extractedInfo.monthlySalary.toLocaleString()}
                  </div>
                  <div className="text-sm text-green-700">Monthly Salary</div>
                </div>
              )}
              {extractedInfo.averageBalance > 0 && (
                <div className="text-center">
                  <BanknotesIcon className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="text-lg font-semibold text-green-800">
                    ₹{extractedInfo.averageBalance.toLocaleString()}
                  </div>
                  <div className="text-sm text-green-700">Average Balance</div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Anomalies Warning */}
        {[...salarySlips, ...bankStatements].some(doc => doc.anomalies.length > 0) && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
            <div className="flex items-center text-yellow-800 mb-3">
              <ExclamationTriangleIcon className="w-5 h-5 mr-2" />
              <span className="font-semibold">Document Anomalies Detected</span>
            </div>
            <ul className="text-yellow-700 text-sm space-y-1">
              {[...salarySlips, ...bankStatements]
                .filter(doc => doc.anomalies.length > 0)
                .map((doc, index) => (
                  <li key={index}>
                    <strong>{doc.file.name}:</strong> {doc.anomalies.join(', ')}
                  </li>
                ))}
            </ul>
          </div>
        )}

        {/* Guidelines */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h3 className="font-semibold text-blue-800 mb-3">Document Guidelines:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-blue-700 text-sm">
            <div>
              <h4 className="font-medium mb-2">Salary Slips:</h4>
              <ul className="space-y-1">
                <li>• Last 3 months salary slips</li>
                <li>• Should include employer details</li>
                <li>• Must show gross and net salary</li>
                <li>• Company seal/signature preferred</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Bank Statements:</h4>
              <ul className="space-y-1">
                <li>• Last 6 months statements</li>
                <li>• Should show salary credits</li>
                <li>• Bank letterhead required</li>
                <li>• All pages must be included</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Action Buttons for full step navigation */}
        <div className="flex justify-between mt-8">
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
