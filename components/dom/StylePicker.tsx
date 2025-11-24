import React from 'react';
import { useSnapshot } from 'valtio';
import state from '../../store';
import CustomButton from '../CustomButton';

const StylePicker: React.FC = () => {
  const snap = useSnapshot(state);
  
  const styles = [
    { name: 'Classic', val: 'classic' },
    { name: 'Sharp', val: 'sharp' },
    { name: 'Relaxed', val: 'relaxed' }
  ];

  return (
     <div className="p-4 w-[200px] flex flex-col gap-4 rounded-xl bg-white/80 backdrop-blur-md border border-white/20 shadow-xl text-gray-800">
       <h3 className="font-bold text-sm text-center text-gray-600">Shirt Style</h3>
       <div className="flex flex-col gap-2">
         {styles.map((style) => (
           <CustomButton 
             key={style.name}
             type={snap.shirtStyle === style.val ? 'filled' : 'outline'}
             title={style.name}
             handleClick={() => state.shirtStyle = style.val as any}
             customStyles="text-xs py-2"
           />
         ))}
       </div>
    </div>
  );
};

export default StylePicker;