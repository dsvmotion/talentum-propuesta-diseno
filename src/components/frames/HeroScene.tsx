import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { images } from "@/data/content";

type Props = {
  compact: boolean;
  onReady: () => void;
};

function Planes({ compact, onReady }: Props) {
  const textures = useTexture([images.hero, images.conversacion, images.muro, images.leaf]);
  const group = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0, scroll: 0 });
  const { invalidate, gl } = useThree();
  const readyOnce = useRef(false);

  const maps = useMemo(() => {
    const [hero, conv, muro, leaf] = textures;
    hero.colorSpace = THREE.SRGBColorSpace;
    conv.colorSpace = THREE.SRGBColorSpace;
    muro.colorSpace = THREE.SRGBColorSpace;
    leaf.colorSpace = THREE.SRGBColorSpace;
    return { hero, conv, muro, leaf };
  }, [textures]);

  useEffect(() => {
    if (!readyOnce.current) {
      readyOnce.current = true;
      onReady();
    }
  }, [onReady]);

  useEffect(() => {
    const el = gl.domElement.parentElement ?? gl.domElement;
    const onPointer = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer.current.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      pointer.current.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      invalidate();
    };
    const onLeave = () => {
      pointer.current.tx = 0;
      pointer.current.ty = 0;
      invalidate();
    };
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      pointer.current.scroll = 1 - Math.min(1, Math.max(0, r.bottom / (vh + r.height)));
      invalidate();
    };
    el.addEventListener("pointermove", onPointer, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      el.removeEventListener("pointermove", onPointer);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [gl, invalidate]);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const p = pointer.current;
    p.x += (p.tx - p.x) * Math.min(1, 4 * delta);
    p.y += (p.ty - p.y) * Math.min(1, 4 * delta);
    const s = p.scroll;
    g.rotation.y = p.x * (compact ? 0.22 : 0.28) + s * 0.18;
    g.rotation.x = -p.y * (compact ? 0.12 : 0.16) + s * 0.08;
    g.position.z = s * 1.05;
    g.position.y = s * -0.12;
  });

  const scale = compact ? 0.86 : 0.92;

  return (
    <group ref={group} scale={scale}>
      <mesh position={[compact ? 1.05 : 1.55, compact ? 0.45 : 0.55, -1.35]} rotation={[0.04, -0.36, 0.02]}>
        <planeGeometry args={[compact ? 2.3 : 2.9, compact ? 1.25 : 1.55]} />
        <meshStandardMaterial map={maps.muro} roughness={0.75} metalness={0.04} />
      </mesh>
      <mesh position={[compact ? -1.15 : -1.7, compact ? -0.35 : -0.25, -0.85]} rotation={[0, 0.34, 0]}>
        <planeGeometry args={[compact ? 2.0 : 2.5, compact ? 1.1 : 1.35]} />
        <meshStandardMaterial map={maps.conv} roughness={0.75} metalness={0.04} />
      </mesh>
      <mesh position={[0, 0.05, 0.1]} rotation={[0, 0, 0]}>
        <planeGeometry args={[compact ? 3.15 : 3.9, compact ? 1.85 : 2.15]} />
        <meshStandardMaterial map={maps.hero} roughness={0.7} metalness={0.04} />
      </mesh>
      <mesh position={[compact ? 1.15 : 1.65, compact ? -0.85 : -0.95, 0.7]} rotation={[0, 0, -0.12]}>
        <planeGeometry args={[compact ? 1.2 : 1.4, compact ? 1.25 : 1.45]} />
        <meshStandardMaterial map={maps.leaf} transparent roughness={0.6} metalness={0} depthWrite={false} />
      </mesh>
    </group>
  );
}

function Lights() {
  const accent = useRef<THREE.PointLight>(null);
  useFrame(({ clock }) => {
    if (accent.current) {
      accent.current.intensity = 1.05 + Math.sin(clock.elapsedTime * 1.6) * 0.18;
    }
  });
  return (
    <>
      <ambientLight intensity={0.9} color="#f3f1ee" />
      <directionalLight position={[3, 4, 6]} intensity={0.55} color="#ffffff" />
      <pointLight ref={accent} position={[1.2, 0.4, 3]} intensity={1.25} color="#ff6600" distance={14} />
      <pointLight position={[-2.2, -0.4, 2]} intensity={0.45} color="#245c4a" distance={12} />
    </>
  );
}

export default function HeroScene({ compact, onReady }: Props) {
  return (
    <Canvas
      className="hero-canvas"
      dpr={compact ? [1, 1.25] : [1, 1.75]}
      gl={{ antialias: !compact, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0.05, compact ? 6.6 : 6.1], fov: 34, near: 0.1, far: 40 }}
      frameloop="always"
      style={{ width: "100%", height: "100%" }}
    >
      <Lights />
      <Planes compact={compact} onReady={onReady} />
    </Canvas>
  );
}
