import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { easing } from 'maath';
import { useSnapshot } from 'valtio';
import state from '../../store';
import { Group } from 'three';

const CameraRig: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const group = useRef<Group>(null);
  const snap = useSnapshot(state);

  useFrame((state, delta) => {
    const isBreakpoint = window.innerWidth <= 1260;
    const isMobile = window.innerWidth <= 600;

    // Smooth rotation of the group (parallax effect)
    if(group.current) {
        easing.dampE(
          group.current.rotation,
          [state.pointer.y / 10, -state.pointer.x / 5, 0],
          0.25,
          delta
        );
    }

    // Control camera position only during intro
    // When in customizer (snap.intro === false), let OrbitControls handle position
    if (snap.intro) {
        // Move camera left (-x) to make shirt appear on the right
        // Increase Z to ensure the shirt fits nicely within the 25 FOV
        let targetPosition: [number, number, number] = [-0.4, 0, 5.5]; 
        
        if (isBreakpoint) targetPosition = [0, 0, 6];
        if (isMobile) targetPosition = [0, 0.2, 7];

        easing.damp3(state.camera.position, targetPosition, 0.25, delta);
    }
  });

  return <group ref={group}>{children}</group>;
};

export default CameraRig;