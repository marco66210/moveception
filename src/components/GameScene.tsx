import { useState, useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../store/gameStore';
import Ball from './Ball';
import * as THREE from 'three';

const getRandomPosition = (amplitude: { x: number; y: number; z: number }): [number, number, number] => {
  const randomInRange = (max: number) => (Math.random() - 0.5) * max * 1.6;
  return [
    randomInRange(amplitude.x),
    randomInRange(amplitude.y),
    randomInRange(amplitude.z),
  ];
};

const isPositionValid = (
  position: [number, number, number],
  existingPositions: [number, number, number][],
  minDistance: number
): boolean => {
  return existingPositions.every(existing => {
    const dx = position[0] - existing[0];
    const dy = position[1] - existing[1];
    const dz = position[2] - existing[2];
    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
    return distance >= minDistance;
  });
};

export default function GameScene() {
  const { 
    ballCount, 
    phase, 
    resetGame, 
    incrementLevel, 
    selectedBalls, 
    correctBalls, 
    ballsToSelect,
    amplitude,
    spaceRotation,
    trackingStartTime,
    level
  } = useGameStore();
  
  const [balls, setBalls] = useState<Array<{ id: number; position: [number, number, number] }>>();
  const groupRef = useRef<THREE.Group>(null);
  const rotationRef = useRef({ x: 0, y: 0, z: 0 });
  const timeRef = useRef(0);

  useFrame((state, delta) => {
    if (groupRef.current && phase === 'tracking' && spaceRotation) {
      const elapsedTime = Date.now() - trackingStartTime;
      
      if (elapsedTime > 3000) {
        timeRef.current += delta;

        // Create smooth, organic rotation patterns using sine waves
        const rotationSpeed = 0.15; // Base rotation speed
        const levelMultiplier = 1 + ((level - 9) * 0.2); // Increases rotation intensity with levels

        // Complex rotation patterns
        rotationRef.current.x = Math.sin(timeRef.current * 0.5) * 0.02 * levelMultiplier;
        rotationRef.current.y = Math.cos(timeRef.current * 0.3) * 0.03 * levelMultiplier;
        rotationRef.current.z = Math.sin(timeRef.current * 0.4) * 0.01 * levelMultiplier;

        // Apply smooth rotation using lerp
        groupRef.current.rotation.x += (rotationRef.current.x - groupRef.current.rotation.x) * rotationSpeed * delta;
        groupRef.current.rotation.y += (rotationRef.current.y - groupRef.current.rotation.y) * rotationSpeed * delta;
        groupRef.current.rotation.z += (rotationRef.current.z - groupRef.current.rotation.z) * rotationSpeed * delta;
      }
    } else if (groupRef.current && (!spaceRotation || phase !== 'tracking')) {
      // Smoothly reset rotation when not in tracking phase or space rotation is disabled
      groupRef.current.rotation.x *= 0.95;
      groupRef.current.rotation.y *= 0.95;
      groupRef.current.rotation.z *= 0.95;
    }
  });

  useEffect(() => {
    if (phase === 'results') {
      const timeoutId = setTimeout(() => {
        const correctGuesses = selectedBalls.filter(ball => correctBalls.includes(ball)).length;
        if (correctGuesses === ballsToSelect) {
          incrementLevel();
        } else {
          resetGame();
        }
      }, 2000);
      
      return () => clearTimeout(timeoutId);
    }
  }, [phase, resetGame, incrementLevel, selectedBalls, correctBalls, ballsToSelect]);

  useEffect(() => {
    const positions: [number, number, number][] = [];
    const minDistance = 2.5;
    const maxAttempts = 100;

    const newBalls = Array.from({ length: ballCount }, (_, i) => {
      let position: [number, number, number];
      let attempts = 0;

      do {
        position = getRandomPosition(amplitude);
        attempts++;
      } while (!isPositionValid(position, positions, minDistance) && attempts < maxAttempts);

      positions.push(position);
      return { id: i + 1, position };
    });

    setBalls(newBalls);
  }, [ballCount, amplitude]);

  return (
    <group ref={groupRef}>
      {balls?.map((ball) => (
        <Ball
          key={ball.id}
          id={ball.id}
          position={ball.position}
        />
      ))}
    </group>
  );
}