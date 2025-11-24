import React from 'react';
import { useSnapshot } from 'valtio';
import state from '../store';
import { getContrastingColor } from '../utils/helpers';

interface CustomButtonProps {
  type: 'filled' | 'outline';
  title: string;
  handleClick: () => void;
  customStyles?: string;
}

const CustomButton: React.FC<CustomButtonProps> = ({ type, title, handleClick, customStyles = '' }) => {
  const snap = useSnapshot(state);

  const generateStyle = (type: 'filled' | 'outline') => {
    if (type === 'filled') {
      return {
        backgroundColor: snap.color,
        color: getContrastingColor(snap.color),
      };
    } else if (type === 'outline') {
      return {
        borderWidth: '1px',
        borderColor: snap.color,
        color: snap.color,
      };
    }
  };

  return (
    <button
      className={`px-2 py-1.5 flex-1 rounded-md font-bold text-sm transition-all hover:scale-105 ${customStyles}`}
      style={generateStyle(type)}
      onClick={handleClick}
    >
      {title}
    </button>
  );
};

export default CustomButton;