import React from 'react';
import CustomButton from '../CustomButton';
import { useSnapshot } from 'valtio';
import state from '../../store';

interface AIPickerProps {
  prompt: string;
  setPrompt: (val: string) => void;
  generatingImg: boolean;
  handleSubmit: (type: 'logo' | 'full') => void;
}

const AIPicker: React.FC<AIPickerProps> = ({ prompt, setPrompt, generatingImg, handleSubmit }) => {
  const snap = useSnapshot(state);

  return (
    <div className="p-5 w-full max-w-[280px] flex flex-col gap-5 rounded-2xl bg-white/90 backdrop-blur-xl border border-white/20 shadow-2xl text-gray-800">
      <div className="flex flex-col gap-1">
         <h3 className="font-bold text-sm text-gray-700">AI Texture Generator</h3>
         <p className="text-[11px] text-gray-500 leading-tight">
            Enter a prompt to generate a unique texture.
         </p>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[10px] font-bold text-gray-500 uppercase">Model</label>
        <select 
            className="w-full bg-white border border-gray-200 rounded-md p-2 text-xs text-gray-700 outline-none focus:ring-1 focus:ring-gray-400"
            value={snap.aiModel}
            onChange={(e) => state.aiModel = e.target.value}
        >
            <option value="gemini-2.5-flash-image">Gemini 2.5 Flash (Fast)</option>
            <option value="gemini-3-pro-image-preview">Gemini 3 Pro (High Quality)</option>
        </select>
      </div>

      <textarea
        className="w-full bg-white border border-gray-200 rounded-lg p-3 text-sm text-gray-800 placeholder-gray-400 focus:ring-1 focus:ring-gray-400 focus:border-transparent outline-none resize-none h-24 shadow-inner transition-all"
        placeholder="e.g., A futuristic neon geometric pattern..."
        rows={5}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />
      
      <div className="flex flex-col gap-3">
        {generatingImg ? (
          <CustomButton 
            type="outline"
            title="Dreaming up designs..."
            customStyles="text-xs w-full cursor-not-allowed opacity-50 py-3"
            handleClick={() => {}}
          />
        ) : (
          <div className="flex gap-3">
             <div className="flex-1 flex flex-col gap-1 group">
                <CustomButton
                  type="outline"
                  title="Logo"
                  handleClick={() => handleSubmit('logo')}
                  customStyles="text-xs w-full py-2.5 font-bold border-gray-300 group-hover:border-gray-500 transition-colors"
                />
                <span className="text-[9px] text-center text-gray-400">Center Decal</span>
             </div>
             
             <div className="flex-1 flex flex-col gap-1">
                <CustomButton
                  type="filled"
                  title="Full"
                  handleClick={() => handleSubmit('full')}
                  customStyles="text-xs w-full py-2.5 font-bold shadow-sm"
                />
                <span className="text-[9px] text-center text-gray-400">All-over Print</span>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIPicker;