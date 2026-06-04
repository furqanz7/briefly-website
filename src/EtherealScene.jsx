import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { memo, useMemo, useRef } from "react";
import * as THREE from "three";

const auroraVertex = `
  varying vec2 vUv;
  uniform float uTime;

  void main() {
    vUv = uv;
    vec3 pos = position;
    pos.z += sin(pos.x * 1.8 + uTime * 0.65) * 0.16;
    pos.z += cos(pos.y * 2.7 + uTime * 0.42) * 0.11;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const auroraFragment = `
  varying vec2 vUv;
  uniform float uTime;

  void main() {
    vec2 uv = vUv;
    float ribbon = sin((uv.x * 8.0) + uTime * 0.72) * 0.055;
    ribbon += sin((uv.x * 15.0) - uTime * 0.36) * 0.025;
    float band = smoothstep(0.24, 0.0, abs(uv.y - 0.5 + ribbon));
    float veil = smoothstep(0.0, 0.16, uv.x) * smoothstep(1.0, 0.72, uv.x);
    vec3 violet = vec3(0.52, 0.21, 1.0);
    vec3 blue = vec3(0.12, 0.48, 1.0);
    vec3 mint = vec3(0.23, 0.95, 0.78);
    vec3 color = mix(violet, blue, uv.x);
    color = mix(color, mint, smoothstep(0.62, 1.0, sin(uv.x * 3.2 + uTime * 0.35) * 0.5 + 0.5) * 0.34);
    gl_FragColor = vec4(color, band * veil * 0.92);
  }
`;

function AuroraRibbon({ position, rotation, scale, speed = 1 }) {
  const material = useRef(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 }
    }),
    []
  );

  useFrame((state) => {
    if (material.current) {
      material.current.uniforms.uTime.value =
        state.clock.elapsedTime * speed;
    }
  });

  return (
    <mesh position={position} rotation={rotation} scale={scale}>
      <planeGeometry args={[1, 1, 160, 72]} />
      <shaderMaterial
        ref={material}
        vertexShader={auroraVertex}
        fragmentShader={auroraFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

function ParticleField() {
  const points = useRef(null);
  const positions = useMemo(() => {
    const count = 950;
    const values = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 2.5 + Math.random() * 5.4;
      const angle = Math.random() * Math.PI * 2;
      const drift = (Math.random() - 0.5) * 3.2;
      values[i * 3] = Math.cos(angle) * radius;
      values[i * 3 + 1] = Math.sin(angle) * radius * 0.58 + drift;
      values[i * 3 + 2] = (Math.random() - 0.5) * 5.5;
    }
    return values;
  }, []);

  useFrame((state) => {
    if (!points.current) return;
    points.current.rotation.y = state.clock.elapsedTime * 0.018;
    points.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.18) * 0.035;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.024}
        color="#c8b8ff"
        transparent
        opacity={0.74}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function LogoSignal() {
  const group = useRef(null);
  const texture = useLoader(THREE.TextureLoader, "/assets/briefly-logo.png");

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.38) * 0.08;
    group.current.rotation.y = state.pointer.x * 0.22;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.08;
  });

  return (
    <group ref={group} position={[1.15, 0.54, 0.45]} scale={[1.12, 1.12, 1.12]}>
      <mesh>
        <planeGeometry args={[1.18, 1.18]} />
        <meshBasicMaterial
          map={texture}
          transparent
        opacity={0.94}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh scale={[1.42, 1.42, 1.42]} rotation={[0, 0, Math.PI / 4]}>
        <torusGeometry args={[0.52, 0.006, 8, 96]} />
        <meshBasicMaterial
          color="#8757ff"
          transparent
          opacity={0.48}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

function SceneContent() {
  return (
    <>
      <color attach="background" args={["#050508"]} />
      <ambientLight intensity={0.32} />
      <ParticleField />
      <AuroraRibbon
        position={[-0.35, 0.24, -1.1]}
        rotation={[0.15, -0.28, -0.12]}
        scale={[8.8, 4.1, 1]}
      />
      <AuroraRibbon
        position={[0.7, -0.55, -1.7]}
        rotation={[-0.22, 0.35, 0.16]}
        scale={[7.2, 3.2, 1]}
        speed={0.72}
      />
      <LogoSignal />
    </>
  );
}

function EtherealScene() {
  return (
    <Canvas
      className="ethereal-canvas"
      camera={{ position: [0, 0, 4.8], fov: 46 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
    >
      <SceneContent />
    </Canvas>
  );
}

export default memo(EtherealScene);
