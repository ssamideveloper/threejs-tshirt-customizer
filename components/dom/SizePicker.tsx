import React from 'react';
import { useSnapshot } from 'valtio';
import state from '../../store';
import CustomButton from '../CustomButton';

const SizePicker: React.FC = () => {
  const snap = useSnapshot(state);
  
  const sizes = [
    { name: 'Small', val: 0 },
    { name: 'Medium', val: 1 },
    { name: 'Large', val: 2 }
  ];

  return (
     <div className="p-4 w-[200px] flex flex-col gap-4 rounded-xl bg-white/80 backdrop-blur-md border border-white/20 shadow-xl text-gray-800">
       <h3 className="font-bold text-sm text-center text-gray-600">Logo Size</h3>
       <div className="flex flex-col gap-2">
         {sizes.map((size) => (
           <CustomButton 
             key={size.name}
             type={snap.logoS === size.val ? 'filled' : 'outline'}
             title={size.name}
             handleClick={() => state.logoS = size.val}
             customStyles="text-xs py-2"
           />
         ))}
       </div>
    </div>
  );
};

export default SizePicker;