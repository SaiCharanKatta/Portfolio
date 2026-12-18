import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Inspired by the reference portfolio's image-sampled Three.js particle portrait.
// Keep the existing hero and other sections untouched.
const portraitData = 'data:image/jpeg;base64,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';
type ParticleData = { target: Float32Array; start: Float32Array; color: Float32Array; count: number };
function Cloud({ data }: { data: ParticleData }) {
  const ref = useRef<THREE.Points>(null);
  const startTime = useRef(performance.now());
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(data.start.slice(), 3));
    g.setAttribute('color', new THREE.BufferAttribute(data.color, 3));
    return g;
  }, [data]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useFrame(() => {
    const positions = geometry.attributes.position as THREE.BufferAttribute;
    const elapsed = (performance.now() - startTime.current) / 1000;
    const a = Math.min(1, Math.max(0, (elapsed - 0.2) / 2.6));
    const ease = 1 - Math.pow(1 - a, 3);
    const scatter = Math.min(1, Math.max(0, (window.scrollY - 100) / 600));
    for (let i = 0; i < data.count; i++) {
      const k = i * 3;
      const tx = data.target[k], ty = data.target[k + 1], tz = data.target[k + 2];
      positions.array[k] = data.start[k] * (1 - ease) + tx * ease + tx * scatter * 0.7;
      positions.array[k + 1] = data.start[k + 1] * (1 - ease) + ty * ease + ty * scatter * 0.6;
      positions.array[k + 2] = data.start[k + 2] * (1 - ease) + tz * ease + scatter * 1.4;
    }
    positions.needsUpdate = true;
    if (ref.current) ref.current.rotation.y = Math.sin(elapsed * 0.25) * 0.035;
  });
  return <points ref={ref} geometry={geometry} frustumCulled={false}>
    <pointsMaterial size={0.027} vertexColors transparent opacity={0.98} sizeAttenuation depthWrite={false} />
  </points>;
}
export default function ParticlePortrait() {
  const [data, setData] = useState<ParticleData | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    const image = new Image();
    image.onload = () => {
      if (!active) return;
      try {
        const cols = 150, rows = 185;
        const c = document.createElement('canvas'); c.width = cols; c.height = rows;
        const ctx = c.getContext('2d', { willReadFrequently: true });
        if (!ctx) throw new Error('Canvas unavailable');
        const scale = Math.max(cols / image.width, rows / image.height);
        const w = image.width * scale, h = image.height * scale;
        ctx.drawImage(image, (cols - w) / 2, (rows - h) / 2, w, h);
        const pixels = ctx.getImageData(0, 0, cols, rows).data;
        const target: number[] = [], start: number[] = [], color: number[] = [];
        for (let y = 0; y < rows; y += 2) for (let x = 0; x < cols; x += 2) {
          const k = (y * cols + x) * 4;
          const r = pixels[k] / 255, g = pixels[k + 1] / 255, b = pixels[k + 2] / 255;
          if (pixels[k + 3] < 60 || (r + g + b < 0.15 && Math.random() > 0.12)) continue;
          const px = (x / cols - 0.5) * 4.0, py = (0.5 - y / rows) * 4.9;
          target.push(px, py, 0);
          start.push((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 3);
          color.push(r, g, b);
        }
        setData({ target: new Float32Array(target), start: new Float32Array(start), color: new Float32Array(color), count: target.length / 3 });
      } catch { setFailed(true); }
    };
    image.onerror = () => { if (active) setFailed(true); };
    image.src = portraitData;
    return () => { active = false; };
  }, []);
  return <div className="portrait-stage portrait-pixel-stage" aria-label="Animated particle portrait of Sai Charan Katta">
    {data && !failed ? <Canvas camera={{ position: [0, 0, 9], fov: 35 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: false }}>
      <Cloud data={data} />
    </Canvas> : <img src={portraitData} alt="Sai Charan Katta portrait" className="portrait-fallback-image" onError={(e) => { e.currentTarget.style.display = "none"; }} />}
  </div>;
}
