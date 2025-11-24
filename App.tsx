import React, { useState, useRef, useEffect } from 'react';
import { useSnapshot } from 'valtio';
import { AnimatePresence, motion } from 'framer-motion';
import { Palette, Upload, Cpu, Shirt as ShirtIcon, Image as ImageIcon, Download, Move, Maximize, Scissors } from 'lucide-react';

import state from './store';
import { EditorTab, FilterTab } from './types';
import CanvasModel from './components/canvas/CanvasModel';
import CustomButton from './components/CustomButton';
import Tab from './components/dom/Tab';
import ColorPicker from './components/dom/ColorPicker';
import FilePicker from './components/dom/FilePicker';
import AIPicker from './components/dom/AIPicker';
import PositionPicker from './components/dom/PositionPicker';
import SizePicker from './components/dom/SizePicker';
import StylePicker from './components/dom/StylePicker';

import { generateTexture } from './services/geminiService';
import { reader, canvasDownloader, doGsap } from './utils/helpers';
import 'react-color';

function App() {
  const snap = useSnapshot(state);
  const titleRef = useRef(null);

  const [activeEditorTab, setActiveEditorTab] = useState<string>("");
  const [activeFilterTab, setActiveFilterTab] = useState<{ [key: string]: boolean }>({
    logoShirt: true,
    stylishShirt: false,
  });

  const [file, setFile] = useState<File | null>(null);
  const [prompt, setPrompt] = useState('');
  const [generatingImg, setGeneratingImg] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Responsive check
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (snap.intro && titleRef.current) {
        doGsap(titleRef);
    }
  }, [snap.intro]);

  const handleDecals = (type: 'logo' | 'full', result: string) => {
    const decalType = type === 'logo' ? 'logoDecal' : 'fullDecal';
    state[decalType] = result;
    if (!activeFilterTab[type === 'logo' ? 'logoShirt' : 'stylishShirt']) {
      handleActiveFilterTab(type === 'logo' ? 'logoShirt' : 'stylishShirt');
    }
  };

  const handleActiveFilterTab = (tabName: string) => {
    switch (tabName) {
      case "logoShirt":
        state.isLogoTexture = !activeFilterTab[tabName];
        break;
      case "stylishShirt":
        state.isFullTexture = !activeFilterTab[tabName];
        break;
      default:
        state.isLogoTexture = true;
        state.isFullTexture = false;
        break;
    }
    setActiveFilterTab((prevState) => ({ ...prevState, [tabName]: !prevState[tabName] }));
  };

  const readFile = (type: 'logo' | 'full') => {
    if (!file) return;
    reader(file).then((result) => {
      handleDecals(type, result);
      setActiveEditorTab("");
    });
  };

  const handleAISubmit = async (type: 'logo' | 'full') => {
    if (!prompt) return alert("Please enter a prompt");
    try {
      setGeneratingImg(true);
      // Pass the selected model from state
      const base64 = await generateTexture(prompt, snap.aiModel);
      handleDecals(type, base64);
    } catch (error) {
      alert("Something went wrong generating the image.");
      console.error(error);
    } finally {
      setGeneratingImg(false);
      setActiveEditorTab("");
    }
  };

  const LeftTabs = [
    { name: EditorTab.COLOR, icon: <Palette size={20} /> },
    { name: EditorTab.FILE, icon: <Upload size={20} /> },
    { name: EditorTab.AI, icon: <Cpu size={20} /> },
  ];

  const RightTabs = [
    { name: EditorTab.POSITION, icon: <Move size={20} /> },
    { name: EditorTab.SIZE, icon: <Maximize size={20} /> },
    { name: EditorTab.STYLE, icon: <Scissors size={20} /> },
  ];

  const FilterTabs = [
    { name: FilterTab.LOGO, icon: <ShirtIcon size={24} /> },
    { name: FilterTab.STYLISH, icon: <ImageIcon size={24} /> },
  ];

  const getTabLabel = (name: string) => {
    switch(name) {
        case EditorTab.COLOR: return "Color Picker";
        case EditorTab.FILE: return "Upload Image";
        case EditorTab.AI: return "AI Generator";
        case EditorTab.POSITION: return "Logo Position";
        case EditorTab.SIZE: return "Logo Size";
        case EditorTab.STYLE: return "Shirt Style";
        default: return name;
    }
  };

  const renderEditorContent = () => {
    switch (activeEditorTab) {
      case EditorTab.COLOR: return <ColorPicker />;
      case EditorTab.FILE: return <FilePicker file={file} setFile={setFile} readFile={readFile} />;
      case EditorTab.AI: return <AIPicker prompt={prompt} setPrompt={setPrompt} generatingImg={generatingImg} handleSubmit={handleAISubmit} />;
      case EditorTab.POSITION: return <PositionPicker />;
      case EditorTab.SIZE: return <SizePicker />;
      case EditorTab.STYLE: return <StylePicker />;
      default: return null;
    }
  };

  const transition = { type: 'spring', duration: 0.8 };
  const slideAnimation = (direction: string) => ({
    initial: {
      x: direction === 'left' ? -100 : direction === 'right' ? 100 : 0,
      y: direction === 'up' ? 100 : direction === 'down' ? -100 : 0,
      opacity: 0,
      transition: { ...transition, delay: 0.5 },
    },
    animate: {
      x: 0, y: 0, opacity: 1, transition: { ...transition, delay: 0 },
    },
    exit: {
      x: direction === 'left' ? -100 : direction === 'right' ? 100 : 0,
      y: direction === 'up' ? 100 : direction === 'down' ? -100 : 0,
      transition: { ...transition, delay: 0 },
    },
  });

  const fadeAnimation = {
    initial: { opacity: 0, transition: { ...transition, delay: 0.5 } },
    animate: { opacity: 1, transition: { ...transition, delay: 0 } },
    exit: { opacity: 0, transition: { ...transition, delay: 0 } },
  };

  return (
    <main className="app transition-all ease-in w-full h-screen relative overflow-hidden bg-white">
      <div className="absolute inset-0 z-0">
        <CanvasModel />
      </div>

      <AnimatePresence>
        {snap.intro ? (
          <motion.section className="absolute inset-0 z-10 flex flex-col justify-center items-start p-6 sm:p-16 pointer-events-none" key="home" {...slideAnimation('left')}>
             <motion.header {...slideAnimation('down')} className="absolute top-4 left-4 sm:top-8 sm:left-8 z-20 pointer-events-auto">
                <div ref={titleRef} className="text-xl sm:text-2xl font-black text-gray-900 select-none inline-block">
                    THREEJS <span className="text-xs sm:text-sm font-bold text-gray-600">2.0</span>
                </div>
             </motion.header>

             <motion.div className="flex flex-col justify-center items-start max-w-xl pointer-events-auto" {...slideAnimation('left')}>
                <h1 className="text-[3rem] sm:text-[4rem] md:text-[6rem] font-black leading-[1] text-gray-900 mb-4 sm:mb-6 drop-shadow-sm select-none">
                  LET'S <br className="hidden md:block" /> DO IT.
                </h1>
                <p className="text-gray-600 text-sm sm:text-base font-normal max-w-xs sm:max-w-md mb-6 sm:mb-8 leading-relaxed">
                  Create your unique and exclusive shirt with our brand-new 3D customization tool. <strong>Unleash your imagination</strong> and define your own style.
                </p>
                <CustomButton 
                  type="filled"
                  title="CUSTOMIZE IT"
                  handleClick={() => state.intro = false}
                  customStyles="w-fit px-4 py-2.5 sm:px-6 sm:py-3 font-bold text-sm shadow-lg hover:shadow-xl"
                />
             </motion.div>
          </motion.section>
        ) : (
          <motion.div key="customizer" className="absolute inset-0 z-10 pointer-events-none">
             <motion.div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex gap-4 pointer-events-auto items-center" {...fadeAnimation}>
                <CustomButton 
                  type="filled"
                  title="Go Back"
                  handleClick={() => state.intro = true}
                  customStyles="w-fit px-4 py-2.5 font-bold text-sm shadow-md"
                />
                <button 
                    className="bg-white/50 backdrop-blur-md p-2.5 rounded-lg text-gray-800 hover:bg-white/80 transition-all border border-white/20 shadow-md"
                    onClick={canvasDownloader}
                    title="Download"
                >
                    <Download size={20} />
                </button>
             </motion.div>

             {/* Left Sidebar Tabs (Color, File, AI) */}
             <motion.div className="absolute top-1/4 left-4 sm:left-6 z-20 flex flex-col gap-4 pointer-events-auto" {...slideAnimation('left')}>
                <div className="flex flex-col gap-4 bg-white/50 backdrop-blur-md p-3 rounded-xl border border-white/20 shadow-lg">
                    {LeftTabs.map((tab) => (
                        <div key={tab.name} className="relative flex items-center group">
                            <Tab 
                                {...tab}
                                isActive={activeEditorTab === tab.name}
                                onClick={() => setActiveEditorTab(activeEditorTab === tab.name ? "" : tab.name)}
                            />
                            {/* Tooltip */}
                            {!isMobile && activeEditorTab !== tab.name && (
                                <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-gray-900/90 text-white text-[10px] font-medium rounded-md opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap backdrop-blur-sm shadow-xl z-50">
                                     {getTabLabel(tab.name)}
                                </div>
                            )}
                            {/* Desktop Popover */}
                            {!isMobile && activeEditorTab === tab.name && (
                                <div className="absolute left-full ml-4">
                                    {renderEditorContent()}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
             </motion.div>

             {/* Right Sidebar Tabs (Position, Size, Style) */}
             <motion.div className="absolute top-1/4 right-4 sm:right-6 z-20 flex flex-col gap-4 pointer-events-auto" {...slideAnimation('right')}>
                <div className="flex flex-col gap-4 bg-white/50 backdrop-blur-md p-3 rounded-xl border border-white/20 shadow-lg">
                    {RightTabs.map((tab) => (
                        <div key={tab.name} className="relative flex items-center justify-end group">
                            {/* Tooltip */}
                            {!isMobile && activeEditorTab !== tab.name && (
                                <div className="absolute right-full mr-3 px-2.5 py-1.5 bg-gray-900/90 text-white text-[10px] font-medium rounded-md opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap backdrop-blur-sm shadow-xl z-50">
                                     {getTabLabel(tab.name)}
                                </div>
                            )}
                            <Tab 
                                {...tab}
                                isActive={activeEditorTab === tab.name}
                                onClick={() => setActiveEditorTab(activeEditorTab === tab.name ? "" : tab.name)}
                            />
                            {/* Desktop Popover */}
                            {!isMobile && activeEditorTab === tab.name && (
                                <div className="absolute right-full mr-4">
                                    {renderEditorContent()}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
             </motion.div>

             {/* Mobile Center Modal for Pickers */}
             {isMobile && activeEditorTab && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-auto bg-black/20 backdrop-blur-sm" onClick={() => setActiveEditorTab("")}>
                    <div className="relative animate-in fade-in zoom-in duration-200" onClick={(e) => e.stopPropagation()}>
                        {renderEditorContent()}
                        <button 
                            className="absolute -top-10 right-0 text-white font-bold bg-black/50 rounded-full w-8 h-8 flex items-center justify-center"
                            onClick={() => setActiveEditorTab("")}
                        >
                            ✕
                        </button>
                    </div>
                </div>
             )}

             <motion.div className="absolute bottom-4 sm:bottom-8 w-full flex justify-center items-center z-20 pointer-events-auto" {...slideAnimation('up')}>
                 <div className="flex gap-4 sm:gap-6 bg-white/50 backdrop-blur-md px-6 py-3 sm:px-8 rounded-full border border-white/20 shadow-lg">
                    {FilterTabs.map((tab) => (
                        <Tab
                            key={tab.name}
                            {...tab}
                            isFilterTab
                            isActive={false}
                            isOnFilter={activeFilterTab[tab.name]}
                            onClick={() => handleActiveFilterTab(tab.name)}
                        />
                    ))}
                 </div>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;