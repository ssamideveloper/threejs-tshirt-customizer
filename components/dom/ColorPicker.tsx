import React from 'react';
import { SketchPicker } from 'react-color';
import { useSnapshot } from 'valtio';
import state from '../../store';

const ColorPicker: React.FC = () => {
  const snap = useSnapshot(state);

  return (
    <div className="bg-white/80 p-3 rounded-xl backdrop-blur-md shadow-xl border border-white/20 w-min">
      <SketchPicker
        color={snap.color}
        disableAlpha
        onChange={(color) => (state.color = color.hex)}
        presetColors={[
          "#EFBD48", "#2CCCE4", "#FF8A65", "#7098DA", 
          "#C19277", "#FF96AD", "#512314", "#5F123D",
          "#FFFFFF", "#000000", "#353934", "#A020F0"
        ]}
        styles={{
            default: {
                picker: { background: 'transparent', boxShadow: 'none', padding: 0, width: '160px' },
                saturation: { borderRadius: '8px', marginBottom: '10px' },
                controls: { display: 'flex', gap: '8px' }
            }
        }}
      />
    </div>
  );
};

export default ColorPicker;