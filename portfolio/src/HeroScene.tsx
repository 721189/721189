import React, { Suspense, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line, OrbitControls, Sparkles } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

function NetworkCore() {
  const points = useMemo(() => {
    const result: THREE.Vector3[] = [];
    for (let i=0;i<34;i++) {
      const phi=Math.acos(-1+(2*i)/34);
      const theta=Math.sqrt(34*Math.PI)*phi;
      result.push(new THREE.Vector3(1.72*Math.cos(theta)*Math.sin(phi),1.72*Math.sin(theta)*Math.sin(phi),1.72*Math.cos(phi)));
    }
    return result;
  },[]);
  const ref = React.useRef<THREE.Group>(null);
  useFrame((state,delta) => {
    if(ref.current) {
      ref.current.rotation.y += delta*0.075;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime*0.15)*0.12;
    }
  });
  const links = useMemo(() => {
    const result: [THREE.Vector3,THREE.Vector3][] = [];
    points.forEach((point,index)=>points.slice(index+1).forEach(next=>{
      if(point.distanceTo(next)<0.95) result.push([point,next]);
    }));
    return result;
  },[points]);
  return <group ref={ref}>
    <mesh><icosahedronGeometry args={[1.65,2]}/><meshBasicMaterial color="#07131e" wireframe transparent opacity={0.12}/></mesh>
    {links.map((link,index)=><Line key={index} points={link} color="#42d9ef" transparent opacity={0.22} lineWidth={0.7}/>)}
    {points.map((point,index)=><mesh key={index} position={point.toArray()}><sphereGeometry args={[index%5===0?0.045:0.022,12,12]}/><meshBasicMaterial color={index%5===0?"#a78bfa":"#6de8f4"}/></mesh>)}
    <mesh><sphereGeometry args={[0.42,32,32]}/><meshBasicMaterial color="#0b2635" transparent opacity={0.8}/></mesh>
    <mesh><sphereGeometry args={[0.46,32,32]}/><meshBasicMaterial color="#5ee7f4" wireframe transparent opacity={0.34}/></mesh>
  </group>;
}

export default function HeroScene() {
  const reduce=useReducedMotion();
  return <div className="scene">
    <Canvas camera={{position:[0,0,6.5],fov:42}} dpr={[1,1.25]} gl={{alpha:true,antialias:true}}>
      <ambientLight intensity={0.6}/>
      <Suspense fallback={null}>
        <Float speed={reduce?0:1.1} rotationIntensity={0.12} floatIntensity={0.25}><NetworkCore/></Float>
        <Sparkles count={reduce?0:60} scale={7} size={1.5} speed={0.22} opacity={0.55} color="#73e8f3"/>
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={!reduce} autoRotateSpeed={0.25}/>
    </Canvas>
    <div className="scene-glow"/>
  </div>;
}
