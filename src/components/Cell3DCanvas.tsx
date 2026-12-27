'use client';

import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Center } from '@react-three/drei';

interface Cell3DCanvasProps {
  selectedKey: string;
  organelles: Array<{ key: string; name: string; color: string }>;
  onSelectOrganelle: (key: string) => void;
}

export default function Cell3DCanvas({
  selectedKey,
  onSelectOrganelle,
}: Cell3DCanvasProps) {
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const supportsWebGL = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
      );
      setHasWebGL(supportsWebGL);
    } catch {
      setHasWebGL(false);
    }
  }, []);

  if (!hasWebGL) {
    return (
      <InteractiveCellFallback
        selectedKey={selectedKey}
        onSelect={onSelectOrganelle}
      />
    );
  }

  return (
    <div className="w-full h-full relative bg-gradient-to-b from-slate-50 to-slate-100 min-h-[420px]">
      <Canvas camera={{ position: [0, 0, 5.4], fov: 55 }}>
        <ambientLight intensity={0.75} />
        <directionalLight position={[6, 8, 6]} intensity={0.85} />
        <pointLight position={[-6, -4, 4]} intensity={0.35} color="#bfdbfe" />

        <Center>
          <group>
            {/* Outer Cell Membrane */}
            <mesh
              onClick={() => onSelectOrganelle('membrane')}
              scale={selectedKey === 'membrane' ? 1.03 : 1.0}
            >
              <sphereGeometry args={[2.5, 32, 32]} />
              <meshStandardMaterial
                color={selectedKey === 'membrane' ? '#d97706' : '#64748b'}
                transparent
                opacity={selectedKey === 'membrane' ? 0.2 : 0.1}
                roughness={0.5}
              />
            </mesh>
            <mesh
              onClick={() => onSelectOrganelle('membrane')}
              scale={selectedKey === 'membrane' ? 1.03 : 1.0}
            >
              <sphereGeometry args={[2.5, 20, 20]} />
              <meshBasicMaterial
                color={selectedKey === 'membrane' ? '#d97706' : '#94a3b8'}
                wireframe
                transparent
                opacity={selectedKey === 'membrane' ? 0.35 : 0.15}
              />
            </mesh>

            {/* Nucleus */}
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelectOrganelle('nucleus');
              }}
              scale={selectedKey === 'nucleus' ? 1.12 : 1.0}
              position={[0, 0, 0]}
            >
              <sphereGeometry args={[0.8, 32, 32]} />
              <meshStandardMaterial
                color="#4f46e5"
                emissive={selectedKey === 'nucleus' ? '#4f46e5' : '#000000'}
                emissiveIntensity={selectedKey === 'nucleus' ? 0.25 : 0}
                roughness={0.35}
              />
            </mesh>

            {/* Mitochondria 1 */}
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelectOrganelle('mitochondria');
              }}
              scale={selectedKey === 'mitochondria' ? 1.18 : 1.0}
              position={[1.4, 0.65, 0.35]}
              rotation={[0.5, 0.5, 0.8]}
            >
              <capsuleGeometry args={[0.22, 0.5, 10, 16]} />
              <meshStandardMaterial
                color="#e11d48"
                emissive={selectedKey === 'mitochondria' ? '#e11d48' : '#000000'}
                emissiveIntensity={selectedKey === 'mitochondria' ? 0.25 : 0}
                roughness={0.4}
              />
            </mesh>

            {/* Mitochondria 2 */}
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelectOrganelle('mitochondria');
              }}
              scale={selectedKey === 'mitochondria' ? 1.18 : 1.0}
              position={[-0.9, -1.25, -0.55]}
              rotation={[-0.4, 0.9, 0.2]}
            >
              <capsuleGeometry args={[0.2, 0.45, 10, 16]} />
              <meshStandardMaterial
                color="#e11d48"
                emissive={selectedKey === 'mitochondria' ? '#e11d48' : '#000000'}
                emissiveIntensity={selectedKey === 'mitochondria' ? 0.25 : 0}
                roughness={0.4}
              />
            </mesh>

            {/* Golgi Apparatus */}
            <group
              onClick={(e) => {
                e.stopPropagation();
                onSelectOrganelle('golgi');
              }}
              scale={selectedKey === 'golgi' ? 1.12 : 1.0}
              position={[-1.25, 0.85, 0.2]}
              rotation={[0.3, -0.5, 0.2]}
            >
              <mesh position={[0, 0, 0]}>
                <torusGeometry args={[0.4, 0.08, 12, 24, Math.PI]} />
                <meshStandardMaterial color="#db2777" roughness={0.4} />
              </mesh>
              <mesh position={[0, 0.16, 0]} scale={[0.85, 0.85, 0.85]}>
                <torusGeometry args={[0.4, 0.08, 12, 24, Math.PI]} />
                <meshStandardMaterial color="#ec4899" roughness={0.4} />
              </mesh>
              <mesh position={[0, 0.32, 0]} scale={[0.7, 0.7, 0.7]}>
                <torusGeometry args={[0.4, 0.08, 12, 24, Math.PI]} />
                <meshStandardMaterial color="#f472b6" roughness={0.4} />
              </mesh>
            </group>

            {/* Endoplasmic Reticulum */}
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelectOrganelle('er');
              }}
              scale={selectedKey === 'er' ? 1.1 : 1.0}
              position={[0.35, -0.55, 0.45]}
              rotation={[1.2, 0.3, 0.5]}
            >
              <torusGeometry args={[1.08, 0.11, 14, 36]} />
              <meshStandardMaterial
                color="#059669"
                emissive={selectedKey === 'er' ? '#059669' : '#000000'}
                emissiveIntensity={selectedKey === 'er' ? 0.2 : 0}
                roughness={0.45}
              />
            </mesh>

            {/* Ribosomes */}
            <group
              onClick={(e) => {
                e.stopPropagation();
                onSelectOrganelle('ribosomes');
              }}
            >
              {Array.from({ length: 18 }).map((_, i) => {
                const angle = (i / 18) * Math.PI * 2;
                const radius = 1.25 + Math.sin(i * 3) * 0.38;
                const y = Math.cos(i * 2) * 1.1;
                const x = Math.cos(angle) * radius;
                const z = Math.sin(angle) * radius;
                return (
                  <mesh
                    key={i}
                    position={[x, y, z]}
                    scale={selectedKey === 'ribosomes' ? 1.65 : 1.0}
                  >
                    <sphereGeometry args={[0.055, 12, 12]} />
                    <meshStandardMaterial color="#0284c7" roughness={0.3} />
                  </mesh>
                );
              })}
            </group>
          </group>
        </Center>

        <OrbitControls
          enableZoom
          enablePan
          enableRotate
          minDistance={2.2}
          maxDistance={8.5}
        />
      </Canvas>

      {/* Active Label */}
      <div className="absolute top-4 left-4 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full border border-slate-200 shadow-xs text-xs flex items-center gap-2 pointer-events-none">
        <span className="w-2 h-2 rounded-full bg-emerald-500" />
        <span className="text-slate-500 font-medium">Selected:</span>
        <span className="font-semibold text-slate-900 uppercase tracking-wide">
          {selectedKey === 'er' ? 'Endoplasmic Reticulum' : selectedKey}
        </span>
      </div>
    </div>
  );
}

function InteractiveCellFallback({
  selectedKey,
  onSelect,
}: {
  selectedKey: string;
  onSelect: (key: string) => void;
}) {
  return (
    <div className="w-full h-full relative bg-slate-50 flex flex-col items-center justify-center p-6 min-h-[420px]">
      <h3 className="font-space font-semibold text-xs text-slate-500 mb-6 uppercase tracking-wider text-center">
        Interactive Cell Diagram (2D Fallback)
      </h3>

      <div className="w-[290px] h-[290px] relative flex items-center justify-center">
        <button
          onClick={() => onSelect('membrane')}
          className={`w-[280px] h-[280px] rounded-full border-2 flex items-center justify-center cursor-pointer transition-all ${
            selectedKey === 'membrane'
              ? 'border-amber-500 bg-amber-50/70'
              : 'border-slate-300 bg-white'
          }`}
        >
          <div
            onClick={(e) => {
              e.stopPropagation();
              onSelect('er');
            }}
            className={`w-[180px] h-[180px] rounded-full border-2 border-dashed flex items-center justify-center cursor-pointer transition-all ${
              selectedKey === 'er'
                ? 'border-emerald-600 bg-emerald-50/70'
                : 'border-slate-300'
            }`}
          >
            <div
              onClick={(e) => {
                e.stopPropagation();
                onSelect('nucleus');
              }}
              className={`w-[88px] h-[88px] rounded-full flex items-center justify-center cursor-pointer transition-all text-white text-[11px] font-semibold ${
                selectedKey === 'nucleus'
                  ? 'bg-indigo-700 scale-105 shadow-md'
                  : 'bg-indigo-600'
              }`}
            >
              Nucleus
            </div>
          </div>
        </button>

        <button
          onClick={() => onSelect('mitochondria')}
          className={`absolute top-6 right-8 px-2.5 py-1 rounded-full text-[11px] font-medium cursor-pointer border transition-all ${
            selectedKey === 'mitochondria'
              ? 'bg-rose-600 text-white border-rose-700 shadow-sm'
              : 'bg-white text-rose-700 border-rose-200'
          }`}
        >
          Mitochondria
        </button>

        <button
          onClick={() => onSelect('golgi')}
          className={`absolute bottom-9 left-5 px-2.5 py-1 rounded-full text-[11px] font-medium cursor-pointer border transition-all ${
            selectedKey === 'golgi'
              ? 'bg-pink-600 text-white border-pink-700 shadow-sm'
              : 'bg-white text-pink-700 border-pink-200'
          }`}
        >
          Golgi
        </button>

        <button
          onClick={() => onSelect('ribosomes')}
          className={`absolute bottom-6 right-8 px-2.5 py-1 rounded-full text-[11px] font-medium cursor-pointer border transition-all ${
            selectedKey === 'ribosomes'
              ? 'bg-sky-600 text-white border-sky-700 shadow-sm'
              : 'bg-white text-sky-700 border-sky-200'
          }`}
        >
          Ribosomes
        </button>
      </div>
    </div>
  );
}
