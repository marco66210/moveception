import { useEffect, useRef } from 'react';

export default function PerformanceChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set up the radar chart
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) * 0.8;

    // Draw circular grid
    ctx.strokeStyle = '#304050';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 4; i++) {
      ctx.beginPath();
      ctx.arc(centerX, centerY, (radius * i) / 4, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Draw axis lines
    const axes = 8;
    for (let i = 0; i < axes; i++) {
      const angle = (i * Math.PI * 2) / axes;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(
        centerX + Math.cos(angle) * radius,
        centerY + Math.sin(angle) * radius
      );
      ctx.stroke();
    }

    // Draw performance data (example)
    ctx.beginPath();
    ctx.fillStyle = 'rgba(99, 102, 241, 0.2)';
    ctx.strokeStyle = '#818cf8';
    ctx.lineWidth = 2;

    const dataPoints = [0.7, 0.5, 0.8, 0.6, 0.9, 0.4, 0.7, 0.6];
    dataPoints.forEach((point, i) => {
      const angle = (i * Math.PI * 2) / axes;
      const x = centerX + Math.cos(angle) * radius * point;
      const y = centerY + Math.sin(angle) * radius * point;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });

    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }, []);

  return (
    <div className="bg-white/5 rounded-xl p-6">
      <h3 className="text-lg font-semibold mb-4">Performance Analysis</h3>
      <div className="aspect-[2/1] bg-[#1a2234] rounded-lg p-4">
        <canvas
          ref={canvasRef}
          width={600}
          height={300}
          className="w-full h-full"
        />
      </div>
    </div>
  );
}