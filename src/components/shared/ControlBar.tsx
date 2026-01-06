import { FaMicrophone, FaMicrophoneSlash, FaVideo, FaVideoSlash, FaCamera, FaPhoneSlash, FaExpand, FaCompress } from 'react-icons/fa';
import { useState } from 'react';

interface ControlBarProps {
  isMuted?: boolean;
  isVideoOn?: boolean;
  isFullscreen?: boolean;
  onMuteToggle?: () => void;
  onVideoToggle?: () => void;
  onCapture?: () => void;
  onEndCall?: () => void;
  onFullscreenToggle?: () => void;
  className?: string;
}

export const ControlBar: React.FC<ControlBarProps> = ({
  isMuted = false,
  isVideoOn = true,
  isFullscreen = false,
  onMuteToggle = () => {},
  onVideoToggle = () => {},
  onCapture = () => {},
  onEndCall = () => {},
  onFullscreenToggle = () => {},
  className = '',
}) => {
  const [showTooltip, setShowTooltip] = useState<string | null>(null);

  const controls = [
    {
      id: 'mute',
      icon: isMuted ? FaMicrophoneSlash : FaMicrophone,
      label: isMuted ? 'Unmute' : 'Mute',
      action: onMuteToggle,
      color: isMuted ? 'bg-red-500' : 'bg-gray-700 hover:bg-gray-600',
      tooltip: isMuted ? 'Click to unmute' : 'Click to mute',
    },
    {
      id: 'video',
      icon: isVideoOn ? FaVideo : FaVideoSlash,
      label: isVideoOn ? 'Stop Video' : 'Start Video',
      action: onVideoToggle,
      color: !isVideoOn ? 'bg-red-500' : 'bg-gray-700 hover:bg-gray-600',
      tooltip: isVideoOn ? 'Turn off camera' : 'Turn on camera',
    },
    {
      id: 'capture',
      icon: FaCamera,
      label: 'Capture',
      action: onCapture,
      color: 'bg-blue-600 hover:bg-blue-700',
      tooltip: 'Take a snapshot',
    },
    {
      id: 'fullscreen',
      icon: isFullscreen ? FaCompress : FaExpand,
      label: isFullscreen ? 'Exit Fullscreen' : 'Fullscreen',
      action: onFullscreenToggle,
      color: 'bg-gray-700 hover:bg-gray-600',
      tooltip: isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen',
    },
    {
      id: 'end-call',
      icon: FaPhoneSlash,
      label: 'End Call',
      action: onEndCall,
      color: 'bg-red-600 hover:bg-red-700',
      tooltip: 'End the call',
    },
  ];

  return (
    <div className={`flex flex-wrap justify-center gap-4 p-4 bg-gray-800 rounded-xl shadow-lg ${className}`}>
      {controls.map(({ id, icon: Icon, label, action, color, tooltip }) => (
        <div key={id} className="relative group">
          <button
            onClick={action}
            onMouseEnter={() => setShowTooltip(id)}
            onMouseLeave={() => setShowTooltip(null)}
            className={`flex flex-col items-center justify-center w-16 h-16 rounded-full text-white transition-all duration-200 ${color} ${
              id === 'end-call' ? 'transform hover:scale-110' : ''
            }`}
            aria-label={label}
          >
            <Icon className="text-xl mb-1" />
            <span className="text-xs">{label}</span>
          </button>
          
          {tooltip && (
            <div 
              className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1.5 text-xs font-medium text-white bg-gray-900 rounded-md shadow-lg whitespace-nowrap transition-opacity duration-200 ${
                showTooltip === id ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              {tooltip}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-gray-900"></div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
