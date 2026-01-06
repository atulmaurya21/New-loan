import React from 'react';

interface ArrowStepperProps {
  steps: string[];
  currentStep: number;
  colors?: {
    completed?: string;
    active?: string;
    upcoming?: string;
    final?: string;
    text?: string;
  };
}

const defaultColors = {
  completed: '#A7F3D0', // green-200
  active: '#374151',    // gray-700
  upcoming: '#F3F4F6',  // gray-100
  final: '#FDBA74',     // orange-300
  text: '#374151',
};

export const ArrowStepper: React.FC<ArrowStepperProps> = ({ steps, currentStep, colors = {} }) => {
  const mergedColors = { ...defaultColors, ...colors };
  return (
    <div className="w-full overflow-x-auto hide-scrollbar">
      <div className="flex items-center min-w-max">
        {steps.map((step, idx) => {
          // Determine status
          let bg = mergedColors.upcoming;
          let textColor = mergedColors.text;
          if (idx < currentStep) {
            bg = mergedColors.completed;
            textColor = '#1F2937'; // dark for completed
          } else if (idx === currentStep) {
            bg = mergedColors.active;
            textColor = '#fff';
          }
          if (idx === steps.length - 1) {
            bg = mergedColors.final;
            textColor = '#fff';
          }
          return (
            <div key={step} className="flex items-center">
              {/* Arrow shape */}
              <div
                className="relative flex items-center"
                style={{
                  background: bg,
                  color: textColor,
                  borderTopLeftRadius: 8,
                  borderBottomLeftRadius: 8,
                  padding: '0 24px',
                  minWidth: 110,
                  height: 38,
                  fontWeight: idx === currentStep ? 600 : 500,
                  fontSize: 15,
                  zIndex: steps.length - idx,
                  boxShadow: idx === currentStep ? '0 2px 8px 0 rgba(55,65,81,0.07)' : undefined,
                }}
              >
                <span style={{ zIndex: 2 }}>{step}</span>
                {/* Right arrow triangle except last */}
                {idx !== steps.length - 1 && (
                  <svg
                    width="16"
                    height="38"
                    viewBox="0 0 16 38"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{
                      position: 'absolute',
                      right: -16,
                      top: 0,
                      zIndex: 1,
                    }}
                  >
                    <polygon
                      points="0,0 16,19 0,38"
                      fill={bg}
                      stroke="#E5E7EB"
                      strokeWidth="1"
                    />
                  </svg>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ArrowStepper;
