import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Center, Html } from '@react-three/drei';
import Shirt from './Shirt';
import CameraRig from './CameraRig';
import { useSnapshot } from 'valtio';
import state from '../../store';

const Loader = () => (
  <Html center>
    <div className="flex justify-center items-center">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  </Html>
);

const CanvasModel: React.FC = () => {
  const snap = useSnapshot(state);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 600);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <Canvas
      shadows
      gl={{ preserveDrawingBuffer: true }}
      camera={{ position: [0, 0, 5], fov: 25 }}
      className="w-full max-w-full h-full transition-all ease-in"
    >
      <Suspense fallback={<Loader />}>
        <ambientLight intensity={0.5} />
        <hemisphereLight groundColor={'#111'} intensity={0.01} />
        <spotLight 
            intensity={0.5} 
            angle={0.1} 
            penumbra={1} 
            position={[10, 15, 10]} 
            castShadow 
        />

        <CameraRig>
            <Center>
                <Shirt 
                    logo={snap.logoDecal}
                    full={snap.fullDecal}
                    color={snap.color}
                    logoP={snap.logoP}
                    logoS={snap.logoS}
                    isMobile={isMobile}
                    isFull={snap.isFullTexture}
                    isLogo={snap.isLogoTexture}
                    style={snap.shirtStyle}
                />
            </Center>
        </CameraRig>
        
        <OrbitControls
            enableZoom={true}
            enablePan={true}
            enableRotate={true}
            // Allow viewing from slightly above and below, but prevent going completely under
            minPolarAngle={Math.PI / 4} // 45 degrees
            maxPolarAngle={Math.PI / 1.5} // 120 degrees
            minDistance={2}
            maxDistance={15}
            enabled={!snap.intro}
        />
      </Suspense>
    </Canvas>
  );
};

export default CanvasModel;