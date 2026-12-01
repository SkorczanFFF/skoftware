import { Billboard } from '@react-three/drei';
import { ThreeElements, useLoader } from '@react-three/fiber';
import React, { useEffect } from 'react';
import * as THREE from 'three';

import type { GyroRef } from '@/hooks/useDeviceOrientation';
import type { TactilePulseRefs } from '@/hooks/useTactilePulse';
import type { ViewportTier } from '@/hooks/useViewport';

import Background from '@/components/Hero/Partials/Background';
import HeroBioParticles from '@/components/Hero/Partials/imageParticles/HeroBioParticles';
import ImageParticleField from '@/components/Hero/Partials/imageParticles/ImageParticleField';

useLoader.preload(THREE.TextureLoader, '/me.webp');

// The portrait sits on the right, opposite the offer copy, and centred on
// phones where the copy splits above and below it (Hero).
const SCENE_CONFIG = {
  mobile: { scale: 0.9, groupX: 0, targetX: 0 },
  tablet: { scale: 1.15, groupX: 4, targetX: 1 },
  desktop: { scale: 1.5, groupX: 10, targetX: 6 },
} as const;

const PORTRAIT_EXCLUDE_Y: [number, number] = [106, 432];

type SceneProps = ThreeElements['group'] & {
  onReady?: () => void;
  isMobile?: boolean;
  viewport?: ViewportTier;
  gyroRef?: GyroRef;
  pulse?: TactilePulseRefs;
};

const Scene = ({
  onReady,
  isMobile = false,
  viewport = 'desktop',
  gyroRef,
  pulse,
  ...groupProps
}: SceneProps) => {
  const cfg = SCENE_CONFIG[viewport];

  useEffect(() => {
    if (onReady) requestAnimationFrame(() => onReady());
  }, [onReady]);

  const portraitX = cfg.groupX + (cfg.targetX - cfg.groupX) / cfg.scale;

  return (
    <group {...groupProps} dispose={null} scale={cfg.scale}>
      {/* Float would otherwise tilt it. */}
      <Billboard position={[portraitX, isMobile ? -2.429 : -1.029, -2.504]}>
        <ImageParticleField
          imagePath='/me.webp'
          targetWidth={12.5}
          threshold={80}
          maxSampleWidth={220}
          enableHover={!isMobile}
          pulse={pulse}
          excludeY={PORTRAIT_EXCLUDE_Y}
        />
      </Billboard>
      <HeroBioParticles pulse={pulse} isMobile={isMobile} />
      <Background variant={isMobile ? 'mobile' : 'desktop'} gyroRef={gyroRef} />
    </group>
  );
};

export default React.memo(Scene);
