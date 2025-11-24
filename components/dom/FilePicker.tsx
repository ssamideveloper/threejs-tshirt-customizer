import React from 'react';
import CustomButton from '../CustomButton';

interface FilePickerProps {
  file: File | null;
  setFile: React.Dispatch<React.SetStateAction<File | null>>;
  readFile: (type: 'logo' | 'full') => void;
}

const FilePicker: React.FC<FilePickerProps> = ({ file, setFile, readFile }) => {
  return (
    <div className="p-4 w-[200px] flex flex-col gap-4 rounded-xl bg-white/80 backdrop-blur-md border border-white/20 shadow-xl text-gray-800">
      <div className="flex-1 flex flex-col border-2 border-dashed border-gray-300 rounded-lg items-center justify-center p-4 hover:border-gray-500 transition-colors cursor-pointer relative h-28">
        <input
          id="file-upload"
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
          className="opacity-0 absolute inset-0 cursor-pointer"
        />
        <p className="text-xs text-gray-500 text-center font-semibold">
          {file ? file.name : "Drop image here"}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <CustomButton
          type="outline"
          title="Logo"
          handleClick={() => readFile('logo')}
          customStyles="text-xs py-2"
        />
        <CustomButton
          type="filled"
          title="Full Texture"
          handleClick={() => readFile('full')}
          customStyles="text-xs py-2"
        />
      </div>
    </div>
  );
};

export default FilePicker;