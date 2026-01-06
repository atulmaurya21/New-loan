import React from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  stepNames: string[];
}

export default function ProgressBar({ currentStep, totalSteps, stepNames }: ProgressBarProps) {
  const progressPercentage = Math.min(((currentStep + 1) / totalSteps) * 100, 100);

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-2 sm:px-4 py-4 sm:py-6">
        {/* Progress Bar */}  
        <div className="relative">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs sm:text-sm font-medium text-mifin-content">Progress</span>
            <span className="text-xs sm:text-sm font-medium text-mifin-primary">
              {Math.round(progressPercentage)}% Complete
            </span>
          </div>
          {/* Responsive progress bar thickness */}
          <div className="w-full bg-gray-200 rounded-full h-[7px] sm:h-3">
            <motion.div
              className="h-[7px] sm:h-3 rounded-full"
              style={{ backgroundColor: '#2F4CDD' }}
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Step Indicators */}
        <div className="mt-3 sm:mt-6">
          <div className="flex items-start justify-between overflow-x-auto gap-1 sm:gap-0 px-1 sm:px-0 hide-scrollbar">
            {stepNames.map((stepName, index) => (
              <div key={index} className="flex flex-col items-center flex-1 min-w-[44px] sm:min-w-0">
                <div
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium transition-colors shadow-sm ${
                    index < currentStep
                      ? 'bg-green-500 text-white'
                      : index === currentStep
                      ? 'bg-mifin-primary text-gray-500 ring-2 sm:ring-4 ring-mifin-primary/20'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                  style={{
                    backgroundColor: index < currentStep ? '#10B981' : index === currentStep ? '#2F4CDD' : '#E5E7EB',
                    color: index < currentStep || index === currentStep ? 'white' : '#6B7280'
                  }}
                >
                  {index + 1}
                </div>
                <span className={`mt-0.5 sm:mt-2 text-[10px] sm:text-xs text-center leading-tight px-0.5 sm:px-1 ${
                  index <= currentStep ? 'text-mifin-heading-primary font-medium' : 'text-gray-500'
                }`}>
                  <span className="hidden sm:inline">{stepName}</span>
                  <span className="sm:hidden">{stepName.split(' ')[0]}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
