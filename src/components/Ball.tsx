import { useRef, useEffect } from 'react';
import { Sphere, Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '../store/gameStore';

interface BallProps {
  position: [number, number, number];
  id: number;
}

// Convert 20 km/h to radians per second
const ROTATION_SPEED = (20 * 1000) / (3600 * 2 * Math.PI); // ≈ 0.88 radians per second

export default function Ball({ position, id }: BallProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const velocityRef = useRef(new THREE.Vector3());
  const targetVelocityRef = useRef(new THREE.Vector3());
  const springForceRef = useRef(new THREE.Vector3());
  const { ballSpeed, phase, selectedBalls, correctBalls, wrongBalls, selectBall, guessBall, amplitude, trackingStartTime } = useGameStore();
  
  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.position.set(...position);
      targetVelocityRef.current.set(
        (Math.random() - 0.5) * ballSpeed * 1.5,
        (Math.random() - 0.5) * ballSpeed * 1.5,
        (Math.random() - 0.5) * ballSpeed * 1.5
      );
    }
  }, [position, ballSpeed]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Apply constant rotation during tracking phase, starting immediately
    if (phase === 'tracking') {
      meshRef.current.rotation.x += ROTATION_SPEED * delta;
      meshRef.current.rotation.y += ROTATION_SPEED * delta;
      meshRef.current.rotation.z += ROTATION_SPEED * delta;

      const elapsedTime = Date.now() - trackingStartTime;
      
      if (elapsedTime > 3000) {
        // Natural physics simulation parameters
        const drag = 0.015;
        const springStrength = 0.08;
        const turbulence = 0.0015;
        const maxSpeed = ballSpeed * 1.5;
        
        // Apply spring forces for organic movement
        springForceRef.current.set(
          (Math.random() - 0.5) * turbulence,
          (Math.random() - 0.5) * turbulence - 0.0005,
          (Math.random() - 0.5) * turbulence
        );

        // Smooth velocity transitions
        velocityRef.current.lerp(targetVelocityRef.current, 0.04);
        velocityRef.current.add(springForceRef.current);
        velocityRef.current.multiplyScalar(1 - drag * delta);

        // Update position with smooth interpolation
        meshRef.current.position.add(velocityRef.current);

        // Natural boundary behavior
        ['x', 'y', 'z'].forEach((axis, i) => {
          const maxBound = [amplitude.x, amplitude.y, amplitude.z][i];
          if (Math.abs(meshRef.current!.position[axis]) > maxBound) {
            meshRef.current!.position[axis] = Math.sign(meshRef.current!.position[axis]) * maxBound;
            velocityRef.current[axis] *= -0.85;
            targetVelocityRef.current[axis] *= -0.9;
          }
        });

        // Occasional subtle direction changes
        if (Math.random() < 0.015) {
          const changeMagnitude = 0.08;
          targetVelocityRef.current.add(new THREE.Vector3(
            (Math.random() - 0.5) * changeMagnitude,
            (Math.random() - 0.5) * changeMagnitude,
            (Math.random() - 0.5) * changeMagnitude
          ));
          
          if (targetVelocityRef.current.length() > maxSpeed) {
            targetVelocityRef.current.normalize().multiplyScalar(maxSpeed * (0.8 + Math.random() * 0.4));
          }
        }
      }
    }
  });

  const handleClick = () => {
    if (phase === 'selection') {
      selectBall(id);
    } else if (phase === 'guessing') {
      guessBall(id);
    }
  };

  const isSelected = selectedBalls.includes(id);
  const isWrong = wrongBalls.includes(id);
  const showNumber = phase === 'selection' && isSelected;
  const showHalo = (phase === 'selection' || phase === 'guessing' || phase === 'results') && (isSelected || isWrong);

  // Create tennis ball texture
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Ball base color
  const gradient = ctx.createRadialGradient(256, 256, 0, 256, 256, 256);
  gradient.addColorStop(0, '#e3ff00');
  gradient.addColorStop(1, '#d8f000');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 512, 512);

  // Tennis ball seam
  ctx.strokeStyle = '#666';
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.ellipse(256, 256, 160, 80, 0, 0, Math.PI * 2);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;

  const haloColor = isWrong ? new THREE.Color("#ff2200") : new THREE.Color("#00ff44");
  const ballSize = 0.51;

  return (
    <group onClick={handleClick}>
      {showHalo && (
        <>
          {[2.2, 2.0, 1.8, 1.6, 1.4].map((scale, index) => (
            <Sphere 
              key={index}
              args={[ballSize * scale, 32, 32]} 
              position={meshRef.current?.position || position}
            >
              <meshBasicMaterial
                color={haloColor}
                transparent={true}
                opacity={0.04 + (index * 0.02)}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                side={THREE.BackSide}
              />
            </Sphere>
          ))}
          
          {[1.3, 1.2, 1.1, 1.05].map((scale, index) => (
            <Sphere 
              key={`inner-${index}`}
              args={[ballSize * scale, 32, 32]} 
              position={meshRef.current?.position || position}
            >
              <meshBasicMaterial
                color={haloColor}
                transparent={true}
                opacity={0.2 - (index * 0.03)}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
              />
            </Sphere>
          ))}
        </>
      )}
      
      <Sphere ref={meshRef} args={[ballSize, 64, 64]}>
        <meshPhysicalMaterial
          color="#e3ff00"
          roughness={0.4}
          metalness={0.1}
          clearcoat={0.8}
          clearcoatRoughness={0.2}
          map={texture}
          normalScale={new THREE.Vector2(0.8, 0.8)}
          emissive={isWrong ? "#ff0000" : (isSelected && (phase === 'selection' || phase === 'guessing')) ? "#00ff44" : "#000000"}
          emissiveIntensity={phase !== 'tracking' && (isWrong || isSelected) ? 0.4 : 0}
        />
      </Sphere>

      {showNumber && (
        <Html position={[0, 0, 0.6]} center>
          <div className="text-white text-lg font-bold select-none bg-green-600/80 backdrop-blur-sm rounded-full w-8 h-8 flex items-center justify-center shadow-lg">
            {selectedBalls.indexOf(id) + 1}
          </div>
        </Html>
      )}
    </group>
  );
}