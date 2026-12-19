import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LotusModelProps {
  bloomRef: React.MutableRefObject<number>;
  pointerEnabled?: boolean;
}

/**
 * Generates a single softly cupped low-poly lotus petal BufferGeometry.
 * Pivot rests at the base of the petal (0, 0, 0) pointing up along +Y.
 */
function createPetalGeometry(length: number, width: number, cup: number): THREE.BufferGeometry {
  const segU = 4;
  const segV = 6;
  const positions: number[] = [];
  const indices: number[] = [];

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV; // 0 = base, 1 = tip
    // Taper width organically: narrow at base, widest around 0.42, pointed at tip
    const wProfile = Math.sin(Math.pow(v, 0.72) * Math.PI) * width;
    // Slight outward curve along the spine
    const y = v * length;
    const spineZ = Math.pow(v, 1.8) * length * 0.14;

    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU; // 0..1 across width
      const x = (u - 0.5) * wProfile;
      // Cup cross-section inward (negative Z toward center)
      const edgeFactor = Math.abs(u - 0.5) * 2; // 0 center, 1 edge
      const cupZ = -(1 - edgeFactor * edgeFactor) * cup * Math.sin(v * Math.PI);
      positions.push(x, y, spineZ + cupZ);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + 1;
      const c = (iv + 1) * (segU + 1) + iu;
      const d = c + 1;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

interface PetalSpec {
  yaw: number;
  tiltClosed: number;
  tiltOpen: number;
  radiusOffset: number;
  yOffset: number;
  ring: 'inner' | 'mid' | 'outer';
}

function LotusFlower({ bloomRef, pointerEnabled = true }: LotusModelProps) {
  const rootRef = useRef<THREE.Group>(null);
  const petalRefs = useRef<(THREE.Group | null)[]>([]);
  const smoothedBloom = useRef(bloomRef.current);

  const geometries = useMemo(() => {
    return {
      inner: createPetalGeometry(1.18, 0.58, 0.16),
      mid: createPetalGeometry(1.42, 0.72, 0.2),
      outer: createPetalGeometry(1.56, 0.82, 0.22),
    };
  }, []);

  const materials = useMemo(() => {
    return {
      inner: new THREE.MeshStandardMaterial({
        color: '#F4D9D4',
        emissive: '#3D1E1B',
        emissiveIntensity: 0.18,
        roughness: 0.62,
        metalness: 0.05,
        flatShading: true,
        side: THREE.DoubleSide,
      }),
      mid: new THREE.MeshStandardMaterial({
        color: '#EFC9C3',
        emissive: '#2B1615',
        emissiveIntensity: 0.12,
        roughness: 0.68,
        metalness: 0.04,
        flatShading: true,
        side: THREE.DoubleSide,
      }),
      outer: new THREE.MeshStandardMaterial({
        color: '#E1B0A9',
        emissive: '#1D1211',
        emissiveIntensity: 0.08,
        roughness: 0.74,
        metalness: 0.03,
        flatShading: true,
        side: THREE.DoubleSide,
      }),
      core: new THREE.MeshStandardMaterial({
        color: '#B68A4C',
        emissive: '#B68A4C',
        emissiveIntensity: 0.45,
        roughness: 0.35,
        metalness: 0.65,
        flatShading: true,
      }),
    };
  }, []);

  const petals = useMemo<PetalSpec[]>(() => {
    const list: PetalSpec[] = [];
    // Inner ring (6 petals)
    for (let i = 0; i < 6; i++) {
      list.push({
        yaw: (i / 6) * Math.PI * 2,
        tiltClosed: 0.18,
        tiltOpen: 0.56,
        radiusOffset: 0.12,
        yOffset: 0.02,
        ring: 'inner',
      });
    }
    // Mid ring (8 petals, staggered)
    for (let i = 0; i < 8; i++) {
      list.push({
        yaw: (i / 8) * Math.PI * 2 + Math.PI / 8,
        tiltClosed: 0.32,
        tiltOpen: 0.92,
        radiusOffset: 0.2,
        yOffset: -0.02,
        ring: 'mid',
      });
    }
    // Outer ring (10 petals)
    for (let i = 0; i < 10; i++) {
      list.push({
        yaw: (i / 10) * Math.PI * 2,
        tiltClosed: 0.46,
        tiltOpen: 1.24,
        radiusOffset: 0.26,
        yOffset: -0.06,
        ring: 'outer',
      });
    }
    return list;
  }, []);

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const targetBloom = THREE.MathUtils.clamp(bloomRef.current, 0, 1);
    smoothedBloom.current = THREE.MathUtils.lerp(
      smoothedBloom.current,
      targetBloom,
      1 - Math.exp(-clampedDelta * 6.5)
    );
    const b = smoothedBloom.current;

    if (rootRef.current) {
      const t = state.clock.elapsedTime;
      // Gentle float & slow rotation
      rootRef.current.position.y = Math.sin(t * 0.7) * 0.08 - 0.35;
      rootRef.current.rotation.y = t * 0.08 + b * 0.65;

      // Subtle pointer lean
      const targetRotX = pointerEnabled ? -state.pointer.y * 0.16 + 0.38 : 0.38;
      const targetRotZ = pointerEnabled ? state.pointer.x * 0.14 : 0;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        1 - Math.exp(-clampedDelta * 3.5)
      );
      rootRef.current.rotation.z = THREE.MathUtils.lerp(
        rootRef.current.rotation.z,
        targetRotZ,
        1 - Math.exp(-clampedDelta * 3.5)
      );
    }

    for (let i = 0; i < petals.length; i++) {
      const g = petalRefs.current[i];
      if (!g) continue;
      const spec = petals[i];
      const tilt = THREE.MathUtils.lerp(spec.tiltClosed, spec.tiltOpen, b);
      g.rotation.x = tilt;
    }
  });

  return (
    <group ref={rootRef} scale={0.94}>
      {/* Brass core */}
      <mesh position={[0, 0.2, 0]} material={materials.core}>
        <icosahedronGeometry args={[0.24, 1]} />
      </mesh>
      <mesh position={[0, 0.06, 0]} material={materials.core}>
        <cylinderGeometry args={[0.22, 0.16, 0.18, 8]} />
      </mesh>

      {/* Petals */}
      {petals.map((spec, idx) => (
        <group key={idx} rotation={[0, spec.yaw, 0]}>
          <group
            ref={(el) => {
              petalRefs.current[idx] = el;
            }}
            position={[0, spec.yOffset, spec.radiusOffset]}
            rotation={[THREE.MathUtils.lerp(spec.tiltClosed, spec.tiltOpen, bloomRef.current), 0, 0]}
          >
            <mesh geometry={geometries[spec.ring]} material={materials[spec.ring]} />
          </group>
        </group>
      ))}
    </group>
  );
}

interface LotusSceneProps {
  bloomRef: React.MutableRefObject<number>;
  className?: string;
}

export default function LotusScene({ bloomRef, className = '' }: LotusSceneProps) {
  return (
    <div className={`h-full w-full ${className}`} aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.45, 5.25], fov: 36 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={0.75} color="#E6EEE9" />
        <directionalLight position={[3, 5, 4]} intensity={1.35} color="#FFF3EC" />
        {/* Soft rim light on Jade Deep */}
        <directionalLight position={[-4, 2, -3]} intensity={0.95} color="#EFC9C3" />
        <pointLight position={[0, 0.6, 0]} intensity={1.1} distance={4} color="#B68A4C" />
        <LotusFlower bloomRef={bloomRef} />
      </Canvas>
    </div>
  );
}
