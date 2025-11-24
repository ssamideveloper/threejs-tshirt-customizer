import React from 'react';
import { useSnapshot } from 'valtio';
import state from '../../store';
import { TabProps } from '../../types';

const Tab: React.FC<TabProps> = ({ name, icon, onClick, isActive, isFilterTab, isOnFilter }) => {
  const snap = useSnapshot(state);

  const activeStyles = isFilterTab && isOnFilter
    ? { backgroundColor: snap.color, opacity: 0.5 }
    : { backgroundColor: "transparent", opacity: 1 };

  return (
    <div
      className={`flex items-center justify-center cursor-pointer transition-all select-none
        ${isFilterTab ? 'rounded-full w-12 h-12' : 'rounded-lg w-12 h-12'}
        ${!isFilterTab && isActive ? 'bg-white/80 shadow-inner' : 'hover:bg-white/30'}
      `}
      onClick={onClick}
      style={activeStyles}
    >
      <div className={`${isFilterTab ? 'w-2/3 h-2/3' : 'w-6 h-6'} ${isActive || isFilterTab ? 'text-gray-900' : 'text-gray-600'} flex items-center justify-center`}>
        {icon}
      </div>
    </div>
  );
};

export default Tab;