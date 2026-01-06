import { FaBars, FaTimes, FaUser, FaCamera } from 'react-icons/fa';

interface Props {
  show: boolean;
  toggle: () => void;
}

export const FloatingButtons = ({ show, toggle }: Props) => {
  const actions = [
    { icon: <FaCamera />, tooltip: 'Take Snapshot' },
    { icon: <FaUser />, tooltip: 'Verify Face' },
  ];

  return (
    <div className="fixed bottom-10 right-5 space-y-4 z-50">
      {show &&
        actions.map((btn, idx) => (
          <button
            key={idx}
            className="w-12 h-12 bg-indigo-600 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition"
            title={btn.tooltip}
          >
            {btn.icon}
          </button>
        ))}
      <button
        className="w-14 h-14 bg-purple-600 text-white rounded-full shadow-lg flex items-center justify-center text-xl"
        onClick={toggle}
      >
        {show ? <FaTimes /> : <FaBars />}
      </button>
    </div>
  );
};
