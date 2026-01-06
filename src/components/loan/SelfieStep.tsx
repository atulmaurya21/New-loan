import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { 
  CameraIcon, 
  CheckCircleIcon,
  ExclamationCircleIcon,
  ArrowPathIcon,
  EyeIcon,
  FaceSmileIcon,
  StopIcon
} from '@heroicons/react/24/outline';
import { LoanApplicationData } from '@/app/loan/page';

interface SelfieStepProps {
  data: LoanApplicationData;
  onNext: () => void;
  onPrev: () => void;
  onUpdate: (data: Partial<LoanApplicationData>) => void;
}

type VerificationStep = 'capture' | 'live-detection' | 'processing' | 'success' | 'failed';
type LiveDetectionStatus = 'initializing' | 'detecting' | 'face-found' | 'verifying' | 'completed';

export default function SelfieStep({ data, onNext, onPrev, onUpdate }: SelfieStepProps) {

  const [selfieImage, setSelfieImage] = useState<string | null>(null);
  const [verificationStep, setVerificationStep] = useState<VerificationStep>('capture');
  const [, setUseCamera] = useState(false);

  const [liveDetectionStatus, setLiveDetectionStatus] = useState<LiveDetectionStatus>('initializing');
  const [faceDetected, setFaceDetected] = useState(false);
  const [matchScore, setMatchScore] = useState<number | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [detectionProgress, setDetectionProgress] = useState(0);
  const [livenessChecks, setLivenessChecks] = useState({
    blinkDetected: false,
    headMovement: false,
    smileDetected: false
  });

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const detectionIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Cleanup function for camera stream
  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    if (detectionIntervalRef.current) {
      clearInterval(detectionIntervalRef.current);
      detectionIntervalRef.current = null;
    }
    setUseCamera(false);
    setLiveDetectionStatus('initializing');
    setDetectionProgress(0);
  }, [stream]);

  // Cleanup on component unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  const startLiveVerification = async () => {
    try {
      setVerificationStep('live-detection');
      setLiveDetectionStatus('initializing');
      
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user'
        } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        setStream(mediaStream);
        
        
        // Start face detection after video loads
        videoRef.current.onloadedmetadata = () => {
          startFaceDetection();
        };
      }
    } catch (error) {
      console.error('Camera access error:', error);
      alert('Unable to access camera. Please check permissions and try again.');
      setVerificationStep('capture');
    }
  };

  const startFaceDetection = () => {
    setLiveDetectionStatus('detecting');
    let progress = 0;
    
    detectionIntervalRef.current = setInterval(() => {
      progress += 2;
      setDetectionProgress(progress);
      
      // Simulate face detection stages
      if (progress >= 20 && !faceDetected) {
        setFaceDetected(true);
        setLiveDetectionStatus('face-found');
      }
      
      if (progress >= 40 && !livenessChecks.blinkDetected) {
        setLivenessChecks(prev => ({ ...prev, blinkDetected: true }));
      }
      
      if (progress >= 60 && !livenessChecks.headMovement) {
        setLivenessChecks(prev => ({ ...prev, headMovement: true }));
      }
      
      if (progress >= 80 && !livenessChecks.smileDetected) {
        setLivenessChecks(prev => ({ ...prev, smileDetected: true }));
        setLiveDetectionStatus('verifying');
      }
      
      if (progress >= 100) {
        setLiveDetectionStatus('completed');
        captureLivePhoto();
        if (detectionIntervalRef.current) {
          clearInterval(detectionIntervalRef.current);
          detectionIntervalRef.current = null;
        }
      }
    }, 100);
  };

  const captureLivePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      const context = canvas.getContext('2d');
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      if (context) {
        context.drawImage(video, 0, 0);
        const imageData = canvas.toDataURL('image/jpeg', 0.8);
        setSelfieImage(imageData);
        
        // Stop camera and start processing
        stopCamera();
        processVerification();
      }
    }
  };

 
  const processVerification = async () => {
    setVerificationStep('processing');
    
    // Simulate face detection and matching process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock face matching with PAN/Aadhaar photo
    const mockMatchScore = Math.random() * 40 + 60; // 60-100% match
    setMatchScore(mockMatchScore);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (mockMatchScore >= 75) {
      setVerificationStep('success');
      onUpdate({
        verification: {
          ...data.verification,
          faceMatchVerified: true
        }
      });
    } else {
      setVerificationStep('failed');
    }
  };

  const retakePhoto = () => {
    setSelfieImage(null);
    setVerificationStep('capture');
    setMatchScore(null);
    setFaceDetected(false);
  };

  const handleSubmit = () => {
    if (verificationStep !== 'success') {
      alert('Please complete face verification first');
      return;
    }
    onNext();
  };

  return (
    <div className="max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="text-center mb-8">

          {(verificationStep === 'capture' || verificationStep === 'live-detection') && !selfieImage && (
            <div className="text-center">
              {/* Live Detection Interface */}
              {verificationStep === 'live-detection' ? (
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-semibold text-mifin-heading-secondary mb-2">
                      Live Selfie Verification
                    </h3>
                    <p className="text-mifin-content">
                      Position your face in the frame and follow the instructions
                    </p>
                  </div>

                  <div className="relative max-w-md mx-auto">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      className="w-full rounded-lg shadow-lg"
                    />
                    
                    {/* Live Detection Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="relative">
                        {/* Face Detection Frame */}
                        <div 
                          className={`w-48 h-60 border-4 rounded-full transition-colors duration-300 ${
                            faceDetected ? 'border-green-400' : 'border-blue-400'
                          }`}
                        />
                        
                        {/* Detection Status Icon */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                          {liveDetectionStatus === 'detecting' && (
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            >
                              <ArrowPathIcon className="w-8 h-8 text-blue-400" />
                            </motion.div>
                          )}
                          
                          {faceDetected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring", stiffness: 300 }}
                            >
                              <CheckCircleIcon className="w-8 h-8 text-green-400" />
                            </motion.div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Live Detection Progress */}
                  <div className="max-w-md mx-auto">
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-mifin-content mb-2">
                        <span>Verification Progress</span>
                        <span>{detectionProgress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <motion.div
                          className="h-2 rounded-full"
                          style={{ backgroundColor: '#2F4CDD' }}
                          initial={{ width: 0 }}
                          animate={{ width: `${detectionProgress}%` }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                    </div>

                    {/* Liveness Checks */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <EyeIcon className="w-5 h-5 text-gray-400" />
                          <span className="text-sm font-medium">Blink Detection</span>
                        </div>
                        {livenessChecks.blinkDetected ? (
                          <CheckCircleIcon className="w-5 h-5 text-green-500" />
                        ) : (
                          <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <ArrowPathIcon className="w-5 h-5 text-gray-400" />
                          <span className="text-sm font-medium">Head Movement</span>
                        </div>
                        {livenessChecks.headMovement ? (
                          <CheckCircleIcon className="w-5 h-5 text-green-500" />
                        ) : (
                          <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <FaceSmileIcon className="w-5 h-5 text-gray-400" />
                          <span className="text-sm font-medium">Smile Detection</span>
                        </div>
                        {livenessChecks.smileDetected ? (
                          <CheckCircleIcon className="w-5 h-5 text-green-500" />
                        ) : (
                          <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Stop Live Verification Button */}
                  <div className="flex justify-center">
                    <button
                      onClick={stopCamera}
                      className="flex items-center space-x-2 px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors"
                    >
                      <StopIcon className="w-5 h-5" />
                      <span>Stop Verification</span>
                    </button>
                  </div>
                </div>
              ) : verificationStep === 'capture' ? (
                /* Live Verification Only */
                <div className="space-y-6">
                  <div className="w-32 h-32 bg-gray-100 rounded-full mx-auto flex items-center justify-center mb-6">
                    <CameraIcon className="w-16 h-16 text-gray-400" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-mifin-heading-secondary mb-4">
                    Live Selfie Verification Required
                  </h3>
                  
                  <p className="text-mifin-content mb-6 max-w-md mx-auto">
                    For security purposes, we need to verify your identity using live camera verification. 
                    This helps us ensure the authenticity of your application.
                  </p>
                  
                  <div className="flex justify-center">
                    <button
                      onClick={startLiveVerification}
                      className="flex flex-col items-center p-8 border-2 border-dashed border-gray-300 rounded-lg hover:border-mifin-primary hover:bg-mifin-tab-active-bg transition-colors max-w-xs"
                    >
                      <CameraIcon className="w-12 h-12 mb-4" style={{ color: '#2F4CDD' }} />
                      <span className="font-medium text-mifin-heading-secondary text-lg mb-2">Start Live Verification</span>
                      <span className="text-sm text-mifin-content text-center">Position your face in front of the camera and follow the instructions</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Camera Interface */
                <div className="space-y-6">
                  <div className="relative max-w-md mx-auto">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      className="w-full rounded-lg"
                    />
                    
                    {/* Face Detection Overlay */}
                    {faceDetected && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <div className="w-32 h-40 sm:w-48 sm:h-64 border-2 sm:border-4 border-green-400 rounded-full flex items-center justify-center">
                          <CheckCircleIcon className="w-6 h-6 sm:w-8 sm:h-8 text-green-400" />
                        </div>
                      </motion.div>
                    )}
                    
                    {!faceDetected && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-32 h-40 sm:w-48 sm:h-64 border-2 sm:border-4 border-dashed border-gray-400 rounded-full flex items-center justify-center">
                          <span className="text-gray-500 text-xs sm:text-sm text-center px-2">Position your face here</span>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-4">
                    <button
                      onClick={captureLivePhoto}
                      disabled={!faceDetected}
                      className="w-full sm:w-auto text-white px-6 sm:px-8 py-3 rounded-full font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
                      style={{ backgroundColor: '#2F4CDD' }}
                    >
                      <CameraIcon className="w-4 h-4 sm:w-5 sm:h-5 inline mr-2" />
                      <span className="text-sm sm:text-base">Capture Photo</span>
                    </button>
                    <button
                      onClick={stopCamera}
                      className="w-full sm:w-auto bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-full font-medium transition-colors"
                    >
                      <span className="text-sm sm:text-base">Cancel</span>
                    </button>
                  </div>
                  
                  {!faceDetected && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <p className="text-yellow-800 text-sm text-center">
                        Please position your face within the circle and look directly at the camera
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {selfieImage && verificationStep === 'capture' && (
            <div className="text-center space-y-6">
              <img
                src={selfieImage}
                alt="Captured selfie"
                className="w-64 h-64 object-cover rounded-lg mx-auto border-4 border-gray-200"
              />
              <div className="flex justify-center space-x-4">
                <button
                  onClick={() => processVerification()}
                  className="text-white px-6 py-3 rounded-lg font-medium transition-colors hover:bg-blue-700"
                  style={{ backgroundColor: '#2F4CDD' }}
                >
                  Verify Photo
                </button>
                <button
                  onClick={retakePhoto}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  Retake
                </button>
              </div>
            </div>
          )}

          {verificationStep === 'processing' && (
            <div className="text-center space-y-6">
              {selfieImage && (
                <img
                  src={selfieImage}
                  alt="Processing selfie"
                  className="w-64 h-64 object-cover rounded-lg mx-auto border-4" style={{ borderColor: '#2F4CDD' }}
                />
              )}
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-2 border-mifin-primary border-t-transparent mr-3"></div>
                <span className="font-medium" style={{ color: '#2F4CDD' }}>
                  Verifying face match with your documents...
                </span>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-blue-800 text-sm">
                  Our AI is comparing your photo with the image on your PAN/Aadhaar card
                </p>
              </div>
            </div>
          )}

          {verificationStep === 'success' && (
            <div className="text-center space-y-6">
              {selfieImage && (
                <img
                  src={selfieImage}
                  alt="Verified selfie"
                  className="w-64 h-64 object-cover rounded-lg mx-auto border-4 border-green-400"
                />
              )}
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <div className="flex items-center justify-center mb-4">
                  <CheckCircleIcon className="w-8 h-8 text-green-600 mr-3" />
                  <span className="text-green-800 font-semibold text-lg">
                    Face Verification Successful!
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{matchScore?.toFixed(1)}%</div>
                    <div className="text-green-700">Match Score</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">✓</div>
                    <div className="text-green-700">Identity Verified</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {verificationStep === 'failed' && (
            <div className="text-center space-y-6">
              {selfieImage && (
                <img
                  src={selfieImage}
                  alt="Failed verification"
                  className="w-64 h-64 object-cover rounded-lg mx-auto border-4 border-red-400"
                />
              )}
              <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <div className="flex items-center justify-center mb-4">
                  <ExclamationCircleIcon className="w-8 h-8 text-red-600 mr-3" />
                  <span className="text-red-800 font-semibold text-lg">
                    Face Verification Failed
                  </span>
                </div>
                <p className="text-red-700 text-sm mb-4">
                  The photo doesn&apos;t match sufficiently with your document images. 
                  Match score: {matchScore?.toFixed(1)}% (minimum required: 75%)
                </p>
                <button
                  onClick={retakePhoto}
                  className="text-white px-6 py-3 rounded-lg font-medium transition-colors hover:bg-blue-700"
                  style={{ backgroundColor: '#2F4CDD' }}
                >
                  <ArrowPathIcon className="w-5 h-5 inline mr-2" />
                  Try Again
                </button>
              </div>
            </div>
          )}

          {/* Guidelines */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-800 mb-2">Photo Guidelines:</h4>
            <ul className="text-blue-700 text-sm space-y-1">
              <li>• Look directly at the camera</li>
              <li>• Ensure good lighting on your face</li>
              <li>• Remove glasses or hat if possible</li>
              <li>• Keep a neutral expression</li>
              <li>• Make sure your entire face is visible</li>
            </ul>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between mt-8 gap-4 flex-wrap">
          <button
            onClick={onPrev}
            className="bg-white border border-mifin-primary text-mifin-primary font-poppins font-medium text-mifin-button px-mifin-button-x py-mifin-button-y rounded-mifin hover:bg-gray-50 transition-colors"
          >
            ← Back
          </button>
          <button
            onClick={onNext}
            className="bg-gray-200 border border-gray-300 text-gray-700 font-poppins font-medium text-mifin-button px-mifin-button-x py-mifin-button-y rounded-mifin hover:bg-gray-300 transition-colors"
            type="button"
          >
            Skip
          </button>
          <button
            onClick={handleSubmit}
            disabled={verificationStep !== 'success'}
            className="text-white font-poppins font-medium text-mifin-button px-mifin-button-x py-mifin-button-y rounded-mifin transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
            style={{ backgroundColor: '#2F4CDD' }}
          >
            Continue →
          </button>
        </div>

        {/* Hidden canvas for photo capture */}
        <canvas ref={canvasRef} className="hidden" />
      </motion.div>
    </div>
  );
}
