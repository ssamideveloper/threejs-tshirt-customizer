import React from 'react';
import { useSnapshot } from 'valtio';
import state from '../../store';
import CustomButton from '../CustomButton';

const PositionPicker: React.FC = () => {
  const snap = useSnapshot(state);
  
  const positions = [
    { name: 'Left', val: 0 },
    { name: 'Center', val: 1 },
    { name: 'Right', val: 2 }
  ];

  return (
    <div className="p-4 w-[200px] flex flex-col gap-4 rounded-xl bg-white/80 backdrop-blur-md border border-white/20 shadow-xl text-gray-800">
       <h3 className="font-bold text-sm text-center text-gray-600">Logo Position</h3>
       <div className="flex flex-col gap-2">
         {positions.map((pos) => (
           <CustomButton 
             key={pos.name}
             type={snap.logoP === pos.val ? 'filled' : 'outline'}
             title={pos.name}
             handleClick={() => state.logoP = pos.val}
             customStyles="text-xs py-2"
           />
         ))}
       </div>
    </div>
  );
};

export default PositionPicker;