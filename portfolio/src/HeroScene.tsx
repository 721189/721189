import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

function CameraControls() {
  const { camera, gl } = useThree();
  const controls = useMemo(() => new OrbitControls(camera, gl.domElement), [camera, gl]);
  useEffect(() => {
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.04;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.25;
    return () => controls.dispose();
  }, [controls]);
  useFrame(() => controls.update());
  return null;
}

function NetworkCore({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const geometry = useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i < 34; i++) {
      const phi = Math.acos(-1 + (2 * i) / 34);
      const theta = Math.sqrt(34 * Math.PI) * phi;
      points.push(new THREE.Vector3(
        1.72 * Math.cos(theta) * Math.sin(phi),
        1.72 * Math.sin(theta) * Math.sin(phi),
        1.72 * Math.cos(phi)
      ));
    }
    const nodePositions = new Float32Array(points.flatMap(point => point.toArray()));
    const edges: number[] = [];
    points.forEach((point, index) => points.slice(index + 1).forEach(next => {
      if (point.distanceTo(next) < 0.95) edges.push(...point.toArray(), ...next.toArray());
    }));
    const edgeGeometry = new THREE.BufferGeometry();
    edgeGeometry.setAttribute("position", new THREE.Float32BufferAttribute(edges, 3));
    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setAttribute("position", new THREE.BufferAttribute(nodePositions, 3));
    return { edgeGeometry, nodeGeometry };
  }, []);

  useEffect(() => () => {
    geometry.edgeGeometry.dispose();
    geometry.nodeGeometry.dispose();
  }, [geometry]);

  useFrame((state, delta) => {
    if (!group.current || reduced) return;
    group.current.rotation.y += delta * 0.075;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.12;
  });

  return <group ref={group}>
    <mesh>
      <icosahedronGeometry args={[1.65, 2]} />
      <meshBasicMaterial color="#07131e" wireframe transparent opacity={0.12} />
    </mesh>
    <lineSegments geometry={geometry.edgeGeometry}>
      <lineBasicMaterial color="#42d9ef" transparent opacity={0.28} />
    </lineSegments>
    <points geometry={geometry.nodeGeometry}>
      <pointsMaterial color="#75e8f4" size={0.075} sizeAttenuation transparent opacity={0.95} />
    </points>
    <mesh>
      <sphereGeometry args={[0.42, 24, 24]} />
      <meshBasicMaterial color="#0b2635" transparent opacity={0.8} />
    </mesh>
    <mesh>
      <sphereGeometry args={[0.46, 24, 24]} />
      <meshBasicMaterial color="#5ee7f4" wireframe transparent opacity={0.34} />
    </mesh>
  </group>;
}

function AmbientParticles({ reduced }: { reduced: boolean }) {
  const geometry = useMemo(() => {
    const positions: number[] = [];
    for (let i = 0; i < 60; i++) {
      const y = 1 - (i / 59) * 2;
      const radius = Math.sqrt(1 - y * y);
      const angle = Math.PI * (3 - Math.sqrt(5)) * i;
      positions.push(
        3.6 * Math.cos(angle) * radius,
        3.6 * y,
        3.6 * Math.sin(angle) * radius
      );
    }
    const result = new THREE.BufferGeometry();
    result.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return result;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <points geometry={geometry}>
    <pointsMaterial color="#73e8f3" size={0.035} transparent opacity={reduced ? 0.22 : 0.55} sizeAttenuation />
  </points>;
}

export default function HeroScene() {
  const reduced = useReducedMotion();
  return <div className="scene">
    <Canvas camera={{ position: [0, 0, 6.5], fov: 42 }} dpr={[1, 1.25]} gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}>
      <ambientLight intensity={0.6} />
      <NetworkCore reduced={Boolean(reduced)} />
      <AmbientParticles reduced={Boolean(reduced)} />
      <CameraControls />
    </Canvas>
    <div className="scene-glow" />
  </div>;
}
