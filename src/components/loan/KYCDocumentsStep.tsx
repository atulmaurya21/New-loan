import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { 
  DocumentIcon, 
  CloudArrowUpIcon, 
  CheckCircleIcon,
  ExclamationTriangleIcon,
  EyeIcon
} from '@heroicons/react/24/outline';

interface KYCDocuments {
  panCard?: File;
  aadhaarCard?: File;
  panNumber?: string;
  aadhaarNumber?: string;
}

interface KYCDocumentsStepProps {
  data: KYCDocuments;
  onNext: () => void;
  onPrev: () => void;
  onUpdate: (data: KYCDocuments) => void;
}

interface PanExtractedData {
  panNumber: string;
  name: string;
  dateOfBirth: string;
  fatherName: string;
}

interface AadhaarExtractedData {
  aadhaarNumber: string;
  name: string;
  dateOfBirth: string;
  address: string;
}

interface DocumentUpload {
  file: File | null;
  preview: string | null;
  extractedData: PanExtractedData | AadhaarExtractedData | null;
  status: 'idle' | 'uploading' | 'processing' | 'success' | 'error';
  anomalies: string[];
}

export default function KYCDocumentsStep({ data, onNext, onPrev, onUpdate }: KYCDocumentsStepProps) {
  const [section, setSection] = useState<'pan' | 'aadhaar'>('pan');
  const [panUpload, setPanUpload] = useState<DocumentUpload>({
    file: data.panCard || null,
    preview: null,
    extractedData: null,
    status: 'idle',
    anomalies: []
  });

  const [aadhaarUpload, setAadhaarUpload] = useState<DocumentUpload>({
    file: data.aadhaarCard || null,
    preview: null,
    extractedData: null,
    status: 'idle',
    anomalies: []
  });

  const [dragOver, setDragOver] = useState<string | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent, type: string) => {
    e.preventDefault();
    setDragOver(type);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(null);
  }, []);

  const processDocument = async (file: File, type: 'pan' | 'aadhaar') => {
    const setUpload = type === 'pan' ? setPanUpload : setAadhaarUpload;
    
    // Create preview
    const preview = URL.createObjectURL(file);
    
    setUpload(prev => ({
      ...prev,
      file,
      preview,
      status: 'uploading'
    }));

    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    setUpload(prev => ({ ...prev, status: 'processing' }));

    // Simulate OCR processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock extracted data and anomaly detection
    const mockData = type === 'pan' 
      ? {
          panNumber: 'ABCDE1234F',
          name: 'JOHN DOE',
          dateOfBirth: '01/01/1990',
          fatherName: 'FATHER NAME'
        }
      : {
          aadhaarNumber: '1234 5678 9012',
          name: 'John Doe',
          dateOfBirth: '01/01/1990',
          address: '123 Main Street, City, State - 123456'
        };

    const mockAnomalies = Math.random() > 0.7 ? ['Document quality is low', 'Some text is unclear'] : [];

    setUpload(prev => ({
      ...prev,
      extractedData: mockData,
      status: 'success',
      anomalies: mockAnomalies
    }));
  };

  const handleDrop = useCallback(async (e: React.DragEvent, type: 'pan' | 'aadhaar') => {
    e.preventDefault();
    setDragOver(null);

    const files = Array.from(e.dataTransfer.files);
    const file = files[0];

    if (file && (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'application/pdf')) {
      await processDocument(file, type);
    } else {
      alert('Please upload a valid image (JPG, PNG) or PDF file');
    }
  }, []);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>, type: 'pan' | 'aadhaar') => {
    const file = e.target.files?.[0];
    if (file) {
      await processDocument(file, type);
    }
  };

  const handleSubmit = () => {
    if (!panUpload.file || !aadhaarUpload.file) {
      alert('Please upload both PAN and Aadhaar documents');
      return;
    }

    if (panUpload.status !== 'success' || aadhaarUpload.status !== 'success') {
      alert('Please wait for document processing to complete');
      return;
    }

    onUpdate({
      panCard: panUpload.file,
      aadhaarCard: aadhaarUpload.file,
      panNumber:
        panUpload.extractedData && 'panNumber' in panUpload.extractedData
          ? panUpload.extractedData.panNumber
          : undefined,
      aadhaarNumber:
        aadhaarUpload.extractedData && 'aadhaarNumber' in aadhaarUpload.extractedData
          ? aadhaarUpload.extractedData.aadhaarNumber
          : undefined
    });
    onNext();
  };

  const renderUploadArea = (type: 'pan' | 'aadhaar', upload: DocumentUpload, title: string) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 sm:p-6 lg:p-8">
      <h3 className="font-semibold text-mifin-heading-secondary mb-4 flex items-center">
        <DocumentIcon className="w-5 h-5 mr-2" style={{ color: '#2F4CDD' }} />
        {title}
      </h3>

      {!upload.file ? (
        <div
          className={`border-2 border-dashed rounded-lg p-4 sm:p-8 text-center transition-colors ${
            dragOver === type
              ? 'border-mifin-primary bg-mifin-tab-active-bg'
              : 'border-gray-300 hover:border-mifin-primary hover:bg-gray-50'
          }`}
          onDragOver={(e) => handleDragOver(e, type)}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, type)}
        >
          <CloudArrowUpIcon className="w-8 h-8 sm:w-12 sm:h-12 text-gray-400 mx-auto mb-2 sm:mb-4" />
          <p className="text-sm sm:text-base text-mifin-content mb-2">
            <span className="hidden sm:inline">Drag and drop your {title.toLowerCase()} here, or</span>
            <span className="sm:hidden">Upload your {title.toLowerCase()}</span>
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
              onChange={(e) => handleFileSelect(e, type)}
            />
          </label>
          <p className="text-xs text-gray-500 mt-2">
            Supported formats: JPG, PNG, PDF (Max 5MB)
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* File Preview */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <DocumentIcon className="w-8 h-8 mr-3" style={{ color: '#2F4CDD' }} />
              <div>
                <p className="font-medium text-mifin-heading-secondary">{upload.file.name}</p>
                <p className="text-sm text-mifin-content">
                  {(upload.file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            {upload.preview && (
              <button className="hover:text-blue-700 p-2" style={{ color: '#2F4CDD' }}>
                <EyeIcon className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Processing Status */}
          {upload.status === 'uploading' && (
            <div className="flex items-center text-mifin-primary">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-mifin-primary border-t-transparent mr-2"></div>
              Uploading document...
            </div>
          )}

          {upload.status === 'processing' && (
            <div className="flex items-center text-mifin-primary">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-mifin-primary border-t-transparent mr-2"></div>
              Processing with AI OCR...
            </div>
          )}

          {upload.status === 'success' && (
            <div>
              <div className="flex items-center text-green-600 mb-4">
                <CheckCircleIcon className="w-5 h-5 mr-2" />
                Document processed successfully
              </div>

              {/* Extracted Data */}
              {upload.extractedData && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-medium text-green-800 mb-2">Extracted Information:</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    {Object.entries(upload.extractedData).map(([key, value]) => (
                      <div key={key}>
                        <span className="text-green-700 font-medium capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}:
                        </span>
                        <span className="text-green-800 ml-2">{value as string}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Anomalies */}
              {upload.anomalies.length > 0 && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-4">
                  <div className="flex items-center text-yellow-800 mb-2">
                    <ExclamationTriangleIcon className="w-5 h-5 mr-2" />
                    <span className="font-medium">Anomalies Detected:</span>
                  </div>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    {upload.anomalies.map((anomaly, index) => (
                      <li key={index}>• {anomaly}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Re-upload option */}
          <button
            onClick={() => {
              const setUpload = type === 'pan' ? setPanUpload : setAadhaarUpload;
              setUpload({
                file: null,
                preview: null,
                extractedData: null,
                status: 'idle',
                anomalies: []
              });
            }}
            className="text-mifin-primary hover:text-blue-700 text-sm font-medium"
          >
            Upload different document
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8 px-2 sm:px-0">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold mb-2 sm:mb-3" style={{ color: '#435179' }}>
            Upload KYC Documents
          </h2>
          <p className="text-sm sm:text-base px-4 sm:px-0" style={{ color: '#3E4954' }}>
            {section === 'pan'
              ? 'Step 1: Please upload a clear photo of your PAN card for verification.'
              : 'Step 2: Please upload a clear photo of your Aadhaar card for verification.'}
          </p>
        </div>

        {/* Sectioned Upload Areas */}
        <div className="flex flex-col gap-6 mb-8">
          {section === 'pan' && (
            <>
              {renderUploadArea('pan', panUpload, 'PAN Card')}
              <div className="flex justify-end mt-4">
                <button
                  onClick={() => setSection('aadhaar')}
                  disabled={!panUpload.file || panUpload.status !== 'success'}
                  className="text-white font-poppins font-medium text-mifin-button px-mifin-button-x py-mifin-button-y rounded-mifin transition-colors disabled:opacity-60 disabled:cursor-not-allowed hover:bg-blue-700"
                  style={{ backgroundColor: '#2F4CDD' }}
                >
                  Next →
                </button>
              </div>
            </>
          )}
          {section === 'aadhaar' && (
            <>
              {renderUploadArea('aadhaar', aadhaarUpload, 'Aadhaar Card')}
              <div className="flex justify-end mt-4">
                {/* <button
                  onClick={() => setSection('pan')}
                  className="bg-white border border-mifin-primary text-mifin-primary font-poppins font-medium text-mifin-button px-mifin-button-x py-mifin-button-y rounded-mifin hover:bg-gray-50 transition-colors"
                >
                  ← Back to PAN Card
                </button> */}
                <button
                  onClick={handleSubmit}
                  disabled={!aadhaarUpload.file || aadhaarUpload.status !== 'success'}
                  className="text-white font-poppins font-medium text-mifin-button px-mifin-button-x py-mifin-button-y rounded-mifin transition-colors disabled:opacity-60 disabled:cursor-not-allowed hover:bg-blue-700"
                  style={{ backgroundColor: '#2F4CDD' }}
                >
                  Next →
                </button>
              </div>
            </>
          )}
        </div>

        {/* Important Notes */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 sm:p-6 mb-8">
          <h3 className="font-semibold text-blue-800 mb-3 text-sm sm:text-base">Important Guidelines:</h3>
          <ul className="text-blue-700 text-xs sm:text-sm space-y-1 sm:space-y-2">
            <li>• Ensure documents are clear and all text is readable</li>
            <li>• Upload original documents only (no photocopies)</li>
            <li>• Make sure there&apos;s no glare or shadow on the documents</li>
            <li>• All four corners of the document should be visible</li>
          </ul>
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
