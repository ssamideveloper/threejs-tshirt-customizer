import React, { useEffect, useMemo } from 'react';
import { easing } from 'maath';
import { useFrame } from '@react-three/fiber';
import { Decal, useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';

interface ShirtProps {
  logo: string;
  full: string;
  color: string;
  logoP: number;
  logoS: number;
  isMobile: boolean;
  isFull: boolean;
  isLogo: boolean;
  style: 'classic' | 'sharp' | 'relaxed';
}

const Shirt: React.FC<ShirtProps> = ({
  logo,
  full,
  color,
  logoP,
  logoS,
  isMobile,
  isFull,
  isLogo,
  style,
}) => {
  // We use the same model for now, but this structure allows swapping
  const modelUrl = 'https://raw.githubusercontent.com/adrianhajdin/project_threejs_ai/main/client/public/shirt_baked.glb';
  const { nodes, materials } = useGLTF(modelUrl) as any;

  const logoTex = useTexture(logo);
  const fullTex = useTexture(full);

  // Ensure textures update
  useEffect(() => {
    logoTex.needsUpdate = true;
    fullTex.needsUpdate = true;
  }, [logo, full, logoTex, fullTex]);

  fullTex.colorSpace = THREE.SRGBColorSpace;
  logoTex.colorSpace = THREE.SRGBColorSpace;
  logoTex.anisotropy = 16;
  fullTex.anisotropy = 16;

  useFrame((state, delta) => {
    // Smoothly dampen the color
    easing.dampC(materials.lambert1.color, color, 0.25, delta);
  });

  const genP = () => {
    switch (logoP) {
      case 0: return -0.075;
      case 1: return 0;
      case 2: return 0.075;
      default: return 0;
    }
  };

  const genS = () => {
    switch (logoS) {
      case 0: return 0.09;
      case 1: return 0.15;
      case 2: return 0.20;
      default: return 0.15;
    }
  };

  // Simulate different styles via scale adjustments if geometry isn't swapped
  // In a real scenario with multiple GLBs, you would load different urls based on style
  const styleScale = useMemo(() => {
     if(style === 'relaxed') return isMobile ? 2.6 : 3.1; // Slightly larger
     if(style === 'sharp') return isMobile ? 2.4 : 2.9; // Slightly smaller/tighter
     return isMobile ? 2.5 : 3; // Classic
  }, [style, isMobile]);

  return (
    <group scale={styleScale} position={[0, isMobile ? 0.2 : 0, 0]}>
      <mesh
        castShadow
        receiveShadow
        name="tshirt"
        geometry={nodes.T_Shirt_male.geometry}
        material={materials.lambert1}
        material-roughness={1}
        dispose={null}
      >
        {isFull && (
          <Decal 
            position={[0, 0, 0]} 
            rotation={[0, 0, 0]} 
            scale={1} 
            map={fullTex}
          />
        )}
        
        {isLogo && (
          <Decal
            position={[genP(), 0.04, 0.15]}
            rotation={[0, 0, 0]}
            scale={genS()}
            map={logoTex}
            map-anisotropy={16}
            depthTest={true}
            depthWrite={true}
          />
        )}
      </mesh>
    </group>
  );
};

// Preload the model
useGLTF.preload('https://raw.githubusercontent.com/adrianhajdin/project_threejs_ai/main/client/public/shirt_baked.glb');

export default Shirt;