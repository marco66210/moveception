import { Line } from '@react-three/drei';

export default function Grid() {
  const width = 12; // Larger horizontal size
  const height = 6; // Smaller vertical size
  const depth = 8; // Standard depth
  const color = "#304050";
  const lineWidth = 2;

  return (
    <group>
      {/* Front face */}
      <Line points={[[-width, -height, depth], [width, -height, depth]]} color={color} lineWidth={lineWidth} />
      <Line points={[[-width, height, depth], [width, height, depth]]} color={color} lineWidth={lineWidth} />
      <Line points={[[-width, -height, depth], [-width, height, depth]]} color={color} lineWidth={lineWidth} />
      <Line points={[[width, -height, depth], [width, height, depth]]} color={color} lineWidth={lineWidth} />

      {/* Back face */}
      <Line points={[[-width, -height, -depth], [width, -height, -depth]]} color={color} lineWidth={lineWidth} />
      <Line points={[[-width, height, -depth], [width, height, -depth]]} color={color} lineWidth={lineWidth} />
      <Line points={[[-width, -height, -depth], [-width, height, -depth]]} color={color} lineWidth={lineWidth} />
      <Line points={[[width, -height, -depth], [width, height, -depth]]} color={color} lineWidth={lineWidth} />

      {/* Connecting lines */}
      <Line points={[[-width, -height, -depth], [-width, -height, depth]]} color={color} lineWidth={lineWidth} />
      <Line points={[[width, -height, -depth], [width, -height, depth]]} color={color} lineWidth={lineWidth} />
      <Line points={[[-width, height, -depth], [-width, height, depth]]} color={color} lineWidth={lineWidth} />
      <Line points={[[width, height, -depth], [width, height, depth]]} color={color} lineWidth={lineWidth} />
    </group>
  );
}