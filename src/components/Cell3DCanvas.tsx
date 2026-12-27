'use client';

import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Center } from '@react-three/drei';

export type CellType = 'animal' | 'plant';

interface Cell3DCanvasProps {
  cellType: CellType;
  selectedKey: string;
  onSelectOrganelle: (key: string) => void;
}

export default function Cell3DCanvas({
  cellType,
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
        cellType={cellType}
        selectedKey={selectedKey}
        onSelect={onSelectOrganelle}
      />
    );
  }

  const isPlant = cellType === 'plant';

  return (
    <div className="w-full h-full relative bg-[#f9fafb] min-h-[430px]">
      <Canvas camera={{ position: [0, 0, 5.7], fov: 52 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[6, 8, 6]} intensity={0.85} />
        <pointLight position={[-6, -4, 4]} intensity={0.35} color="#f5f1e8" />

        <Center>
          <group>
            {/* Plant Cell Wall (Rigid Outer Rectangular Frame) */}
            {isPlant && (
              <>
                <mesh
                  onClick={() => onSelectOrganelle('cell-wall')}
                  scale={selectedKey === 'cell-wall' ? 1.02 : 1.0}
                >
                  <boxGeometry args={[4.8, 3.8, 3.8]} />
                  <meshStandardMaterial
                    color={selectedKey === 'cell-wall' ? '#15803d' : '#52796f'}
                    transparent
                    opacity={selectedKey === 'cell-wall' ? 0.16 : 0.08}
                    roughness={0.65}
                  />
                </mesh>
                <mesh onClick={() => onSelectOrganelle('cell-wall')}>
                  <boxGeometry args={[4.82, 3.82, 3.82]} />
                  <meshBasicMaterial
                    color={selectedKey === 'cell-wall' ? '#15803d' : '#6b705c'}
                    wireframe
                    transparent
                    opacity={selectedKey === 'cell-wall' ? 0.45 : 0.25}
                  />
                </mesh>
              </>
            )}

            {/* Outer Cell Membrane */}
            <mesh
              onClick={() => onSelectOrganelle('membrane')}
              scale={selectedKey === 'membrane' ? 1.03 : 1.0}
            >
              {isPlant ? (
                <boxGeometry args={[4.3, 3.35, 3.35]} />
              ) : (
                <sphereGeometry args={[2.45, 32, 32]} />
              )}
              <meshStandardMaterial
                color={selectedKey === 'membrane' ? '#9c6644' : '#7f8c8d'}
                transparent
                opacity={selectedKey === 'membrane' ? 0.18 : 0.08}
                roughness={0.5}
              />
            </mesh>
            <mesh
              onClick={() => onSelectOrganelle('membrane')}
              scale={selectedKey === 'membrane' ? 1.03 : 1.0}
            >
              {isPlant ? (
                <boxGeometry args={[4.31, 3.36, 3.36]} />
              ) : (
                <sphereGeometry args={[2.46, 20, 20]} />
              )}
              <meshBasicMaterial
                color={selectedKey === 'membrane' ? '#9c6644' : '#94a3b8'}
                wireframe
                transparent
                opacity={0.18}
              />
            </mesh>

            {/* Nucleus */}
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelectOrganelle('nucleus');
              }}
              scale={selectedKey === 'nucleus' ? 1.12 : 1.0}
              position={isPlant ? [-1.05, 0.45, 0] : [0, 0, 0]}
            >
              <sphereGeometry args={[isPlant ? 0.68 : 0.78, 32, 32]} />
              <meshStandardMaterial
                color="#111827"
                emissive={selectedKey === 'nucleus' ? '#111827' : '#000000'}
                emissiveIntensity={selectedKey === 'nucleus' ? 0.25 : 0}
                roughness={0.4}
              />
            </mesh>

            {/* Large Central Vacuole (Plant Only) */}
            {isPlant && (
              <mesh
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectOrganelle('vacuole');
                }}
                scale={selectedKey === 'vacuole' ? 1.06 : 1.0}
                position={[0.75, -0.1, -0.15]}
              >
                <sphereGeometry args={[1.05, 24, 24]} />
                <meshStandardMaterial
                  color="#4a7c8c"
                  transparent
                  opacity={selectedKey === 'vacuole' ? 0.78 : 0.55}
                  roughness={0.25}
                />
              </mesh>
            )}

            {/* Chloroplasts (Plant Only) */}
            {isPlant &&
              [
                [-1.35, -0.85, 0.75],
                [1.4, 0.95, 0.6],
                [0.1, 1.05, -0.8],
              ].map((pos, idx) => (
                <mesh
                  key={idx}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectOrganelle('chloroplast');
                  }}
                  scale={selectedKey === 'chloroplast' ? 1.18 : 1.0}
                  position={pos as [number, number, number]}
                  rotation={[0.4 * idx, 0.6, 0.3]}
                >
                  <capsuleGeometry args={[0.18, 0.38, 8, 14]} />
                  <meshStandardMaterial color="#2d6a4f" roughness={0.4} />
                </mesh>
              ))}

            {/* Mitochondria */}
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelectOrganelle('mitochondria');
              }}
              scale={selectedKey === 'mitochondria' ? 1.18 : 1.0}
              position={isPlant ? [-0.25, -1.0, 0.75] : [1.35, 0.65, 0.35]}
              rotation={[0.5, 0.5, 0.8]}
            >
              <capsuleGeometry args={[0.2, 0.45, 10, 16]} />
              <meshStandardMaterial color="#dc2626" roughness={0.45} />
            </mesh>

            {!isPlant && (
              <mesh
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectOrganelle('mitochondria');
                }}
                scale={selectedKey === 'mitochondria' ? 1.18 : 1.0}
                position={[-0.95, -1.2, -0.5]}
                rotation={[-0.4, 0.9, 0.2]}
              >
                <capsuleGeometry args={[0.18, 0.4, 10, 16]} />
                <meshStandardMaterial color="#dc2626" roughness={0.45} />
              </mesh>
            )}

            {/* Golgi Apparatus */}
            <group
              onClick={(e) => {
                e.stopPropagation();
                onSelectOrganelle('golgi');
              }}
              scale={selectedKey === 'golgi' ? 1.12 : 1.0}
              position={isPlant ? [-1.5, 0.95, -0.4] : [-1.25, 0.8, 0.2]}
              rotation={[0.3, -0.5, 0.2]}
            >
              <mesh position={[0, 0, 0]}>
                <torusGeometry args={[0.36, 0.07, 12, 24, Math.PI]} />
                <meshStandardMaterial color="#7f4f6b" roughness={0.45} />
              </mesh>
              <mesh position={[0, 0.14, 0]} scale={[0.85, 0.85, 0.85]}>
                <torusGeometry args={[0.36, 0.07, 12, 24, Math.PI]} />
                <meshStandardMaterial color="#9e6284" roughness={0.45} />
              </mesh>
            </group>

            {/* Endoplasmic Reticulum */}
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelectOrganelle('er');
              }}
              scale={selectedKey === 'er' ? 1.1 : 1.0}
              position={isPlant ? [-0.95, 0.25, 0.1] : [0.35, -0.55, 0.45]}
              rotation={[1.2, 0.3, 0.5]}
            >
              <torusGeometry args={[isPlant ? 0.85 : 1.05, 0.1, 14, 36]} />
              <meshStandardMaterial color="#4c6b53" roughness={0.5} />
            </mesh>

            {/* Ribosomes */}
            <group
              onClick={(e) => {
                e.stopPropagation();
                onSelectOrganelle('ribosomes');
              }}
            >
              {Array.from({ length: 16 }).map((_, i) => {
                const angle = (i / 16) * Math.PI * 2;
                const radius = 1.2 + Math.sin(i * 3) * 0.35;
                const y = Math.cos(i * 2) * 0.95;
                const x = Math.cos(angle) * radius;
                const z = Math.sin(angle) * radius;
                return (
                  <mesh
                    key={i}
                    position={[x, y, z]}
                    scale={selectedKey === 'ribosomes' ? 1.65 : 1.0}
                  >
                    <sphereGeometry args={[0.055, 10, 10]} />
                    <meshStandardMaterial color="#2563eb" roughness={0.35} />
                  </mesh>
                );
              })}
            </group>
          </group>
        </Center>

        <OrbitControls enableZoom enablePan enableRotate minDistance={2.5} maxDistance={9} />
      </Canvas>

      <div className="absolute top-3.5 left-3.5 bg-white/95 border border-[#e5e7eb] px-3 py-1 rounded-lg font-mono-tech text-[11px] flex items-center gap-2 pointer-events-none text-[#111827]">
        <span className="text-[#6b7280] uppercase">{cellType} cell</span>
        <span className="text-[#d1d5db]">/</span>
        <span className="font-semibold uppercase">{selectedKey.replace('-', ' ')}</span>
      </div>
    </div>
  );
}

function InteractiveCellFallback({
  cellType,
  selectedKey,
  onSelect,
}: {
  cellType: CellType;
  selectedKey: string;
  onSelect: (key: string) => void;
}) {
  const isPlant = cellType === 'plant';
  return (
    <div className="w-full h-full bg-[#f9fafb] flex flex-col items-center justify-center p-6 min-h-[430px]">
      <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#6b7280] mb-5">
        {isPlant ? 'Plant Cell' : 'Animal Cell'} — 2D Schematic
      </div>

      <div
        onClick={() => onSelect(isPlant ? 'cell-wall' : 'membrane')}
        className={`w-[290px] h-[250px] relative flex items-center justify-center cursor-pointer border-2 transition-colors ${
          isPlant ? 'rounded-md border-[#15803d] bg-[#f0fdf4]' : 'rounded-full border-[#7f8c8d] bg-white'
        }`}
      >
        <div
          onClick={(e) => {
            e.stopPropagation();
            onSelect('nucleus');
          }}
          className={`w-20 h-20 rounded-full flex items-center justify-center text-white text-[11px] font-medium cursor-pointer ${
            selectedKey === 'nucleus' ? 'bg-[#1f2937] ring-2 ring-[#111827]' : 'bg-[#111827]'
          }`}
        >
          Nucleus
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelect('mitochondria');
          }}
          className="absolute top-6 right-7 px-2 py-0.5 text-[10px] font-mono-tech bg-white border border-[#dc2626] text-[#dc2626] rounded-lg"
        >
          Mitochondria
        </button>

        {isPlant && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelect('chloroplast');
              }}
              className="absolute bottom-6 left-6 px-2 py-0.5 text-[10px] font-mono-tech bg-white border border-[#2d6a4f] text-[#2d6a4f] rounded-lg"
            >
              Chloroplast
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelect('vacuole');
              }}
              className="absolute bottom-6 right-6 px-2 py-0.5 text-[10px] font-mono-tech bg-white border border-[#4a7c8c] text-[#4a7c8c] rounded-lg"
            >
              Vacuole
            </button>
          </>
        )}
      </div>
    </div>
  );
}
