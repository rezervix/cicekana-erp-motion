import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { BRAND } from "./theme";

/** Creates a centered rounded-rectangle THREE.Shape for beveled extruded hardware. */
function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);

  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return shape;
}

function createExtrudedRoundedBox(
  width: number,
  height: number,
  depth: number,
  radius: number,
  bevelSize = 0.015
): THREE.ExtrudeGeometry {
  const shape = createRoundedRectShape(width, height, radius);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevelSize > 0,
    bevelSegments: 4,
    steps: 1,
    bevelSize,
    bevelThickness: bevelSize,
    curveSegments: 16,
  });
  geo.center();
  return geo;
}

interface Laptop3DProps {
  screenTexture: THREE.Texture | null;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  lidOpenDeg?: number;
  finish?: "graphite" | "silver";
  rimGlow?: string;
}

/**
 * Physical PBR 3D Laptop with extruded aluminum lid & base, sculpted InstancedMesh
 * chiclet keys, beveled glass trackpad, barrel hinge, webcam optic, and specular glass glare.
 */
export const Laptop3D: React.FC<Laptop3DProps> = ({
  screenTexture,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  lidOpenDeg = 108,
  finish = "graphite",
  rimGlow = BRAND.azure,
}) => {
  const screenW = 3.2;
  const screenH = (screenW * 9) / 16; // 1.80
  const lidW = screenW + 0.18;
  const lidH = screenH + 0.18;
  const lidDepth = 0.045;
  const baseW = lidW;
  const baseD = lidH + 0.12;
  const baseThick = 0.068;

  const isSilver = finish === "silver";
  const chassisColor = isSilver ? "#DCE4EE" : "#6D7E94";
  const bezelColor = "#06090F";

  const lidGeo = useMemo(() => createExtrudedRoundedBox(lidW, lidH, lidDepth, 0.1, 0.016), [lidW, lidH]);
  const baseGeo = useMemo(() => createExtrudedRoundedBox(baseW, baseD, baseThick, 0.11, 0.02), [baseW, baseD]);
  const keyGeo = useMemo(() => new THREE.BoxGeometry(0.168, 0.02, 0.138), []);
  const keyMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: isSilver ? "#1E293B" : "#111827",
        roughness: 0.42,
        metalness: 0.2,
      }),
    [isSilver]
  );

  // Dispose geometries created via useMemo on unmount
  useEffect(() => {
    return () => {
      lidGeo.dispose();
      baseGeo.dispose();
      keyGeo.dispose();
      keyMat.dispose();
    };
  }, [lidGeo, baseGeo, keyGeo, keyMat]);

  const keysRef = useRef<THREE.InstancedMesh>(null);
  const cols = 13;
  const rows = 5;
  const totalKeys = cols * rows;

  useEffect(() => {
    const mesh = keysRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c - (cols - 1) / 2) * 0.215;
        const z = (r - (rows - 1) / 2) * 0.175 - 0.34;
        dummy.position.set(x, baseThick / 2 + 0.014, z);
        // Slightly widen bottom spacebar keys cleanly
        if (r === rows - 1 && c >= 4 && c <= 8) {
          dummy.scale.set(1.22, 1, 1);
        } else {
          dummy.scale.set(1, 1, 1);
        }
        dummy.updateMatrix();
        mesh.setMatrixAt(idx++, dummy.matrix);
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [baseThick]);

  // Lid tilt relative to flat base: closed = +PI/2 forward, 90deg open = 0, 108deg open = -18deg
  const lidTiltRad = THREE.MathUtils.degToRad(90 - lidOpenDeg);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Base Deck Group (hinge edge at z = -baseD/2) */}
      <group position={[0, 0, baseD / 2]}>
        {/* Anodized Aluminum Lower Chassis */}
        <mesh geometry={baseGeo} rotation={[Math.PI / 2, 0, 0]}>
          <meshPhysicalMaterial
            color={chassisColor}
            metalness={isSilver ? 0.85 : 0.78}
            roughness={isSilver ? 0.24 : 0.28}
            clearcoat={0.45}
            clearcoatRoughness={0.22}
          />
        </mesh>

        {/* Keyboard Recess Well */}
        <mesh position={[0, baseThick / 2 + 0.011, -0.34]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.98, 0.96]} />
          <meshStandardMaterial color={isSilver ? "#BAC5D3" : "#2D3B4E"} roughness={0.5} metalness={0.45} />
        </mesh>

        {/* 65 Sculpted Physical Keycaps */}
        <instancedMesh ref={keysRef} args={[keyGeo, keyMat, totalKeys]} />

        {/* Chamfered Glass Trackpad */}
        <mesh position={[0, baseThick / 2 + 0.016, 0.56]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.18, 0.66]} />
          <meshPhysicalMaterial
            color={isSilver ? "#C7D2DF" : "#43536B"}
            roughness={0.18}
            metalness={0.55}
            clearcoat={0.9}
          />
        </mesh>

        {/* Subtle Front Thumb Notch + Precision Chamfer Lip Highlight */}
        <mesh position={[0, baseThick / 2 + 0.014, baseD / 2 - 0.02]}>
          <boxGeometry args={[0.56, 0.02, 0.05]} />
          <meshStandardMaterial color="#0A101B" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0, baseD / 2 + 0.018]}>
          <boxGeometry args={[baseW - 0.28, 0.014, 0.008]} />
          <meshStandardMaterial
            color={isSilver ? "#E2E8F0" : "#94A3B8"}
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>
      </group>

      {/* Barrel Hinge Cylinder */}
      <mesh position={[0, baseThick * 0.45, 0.02]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.042, 0.042, baseW * 0.72, 24]} />
        <meshStandardMaterial color="#0B111C" metalness={0.9} roughness={0.22} />
      </mesh>

      {/* Articulated Display Lid */}
      <group position={[0, baseThick * 0.5, 0]} rotation={[lidTiltRad, 0, 0]}>
        <group position={[0, lidH / 2 + 0.02, 0]}>
          {/* Machined Aluminum Back Lid */}
          <mesh geometry={lidGeo}>
            <meshPhysicalMaterial
              color={chassisColor}
              metalness={isSilver ? 0.86 : 0.8}
              roughness={isSilver ? 0.22 : 0.27}
              clearcoat={0.5}
              clearcoatRoughness={0.2}
            />
          </mesh>

          {/* Subtle Azure Rim Accent on Lid Edge */}
          <mesh position={[0, 0, -lidDepth / 2 - 0.002]}>
            <planeGeometry args={[lidW * 0.25, 0.015]} />
            <meshStandardMaterial
              color={rimGlow}
              emissive={rimGlow}
              emissiveIntensity={0.9}
              roughness={0.3}
            />
          </mesh>

          {/* Sapphire-Black Front Glass Bezel (clears extruded lid bevel cleanly) */}
          <mesh position={[0, 0, lidDepth / 2 + 0.022]}>
            <planeGeometry args={[lidW - 0.06, lidH - 0.06]} />
            <meshPhysicalMaterial color={bezelColor} roughness={0.12} metalness={0.15} clearcoat={1} />
          </mesh>

          {/* Webcam Sensor Optic */}
          <mesh position={[0, lidH / 2 - 0.055, lidDepth / 2 + 0.026]}>
            <circleGeometry args={[0.022, 16]} />
            <meshStandardMaterial color="#1E293B" emissive={rimGlow} emissiveIntensity={0.45} />
          </mesh>

          {/* Luminous 16:9 ERP Screen Surface (clipped glass glare baked in CanvasTexture) */}
          <mesh position={[0, -0.006, lidDepth / 2 + 0.027]}>
            <planeGeometry args={[screenW, screenH]} />
            {screenTexture ? (
              <meshBasicMaterial key="textured" map={screenTexture} color="#FFFFFF" toneMapped={false} />
            ) : (
              <meshBasicMaterial key="blank" color="#080A09" />
            )}
          </mesh>
        </group>
      </group>
    </group>
  );
};

interface StudioMonitor3DProps {
  screenTexture: THREE.Texture | null;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}

/**
 * Physical PBR 3D Studio Display Monitor with slim brushed-aluminum housing,
 * precision angled neck + base plate, and luminous 16:9 ERP texture.
 */
export const StudioMonitor3D: React.FC<StudioMonitor3DProps> = ({
  screenTexture,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}) => {
  const screenW = 3.6;
  const screenH = (screenW * 9) / 16; // 2.025
  const frameW = screenW + 0.16;
  const frameH = screenH + 0.16;
  const depth = 0.065;

  const frameGeo = useMemo(() => createExtrudedRoundedBox(frameW, frameH, depth, 0.08, 0.015), [frameW, frameH]);
  const baseGeo = useMemo(() => createExtrudedRoundedBox(1.15, 0.78, 0.035, 0.08, 0.012), []);

  useEffect(() => {
    return () => {
      frameGeo.dispose();
      baseGeo.dispose();
    };
  }, [frameGeo, baseGeo]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Weighted Brushed Aluminum Base */}
      <mesh geometry={baseGeo} position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <meshPhysicalMaterial color="#CBD5E1" metalness={0.86} roughness={0.24} clearcoat={0.4} />
      </mesh>

      {/* Precision Angled Neck */}
      <mesh position={[0, 0.72, -0.22]} rotation={[0.14, 0, 0]}>
        <boxGeometry args={[0.26, 1.4, 0.055]} />
        <meshPhysicalMaterial color="#B8C4D4" metalness={0.88} roughness={0.22} />
      </mesh>

      {/* Panel Assembly */}
      <group position={[0, 1.65, -0.06]} rotation={[-0.03, 0, 0]}>
        {/* Aluminum Shell */}
        <mesh geometry={frameGeo}>
          <meshPhysicalMaterial color="#DCE4EE" metalness={0.85} roughness={0.25} clearcoat={0.45} />
        </mesh>

        {/* Edge Glass Bezel */}
        <mesh position={[0, 0, depth / 2 + 0.021]}>
          <planeGeometry args={[frameW - 0.04, frameH - 0.04]} />
          <meshPhysicalMaterial color="#05080D" roughness={0.1} metalness={0.2} clearcoat={1} />
        </mesh>

        {/* Active ERP 16:9 Display */}
        <mesh position={[0, 0, depth / 2 + 0.026]}>
          <planeGeometry args={[screenW, screenH]} />
          {screenTexture ? (
            <meshBasicMaterial key="textured" map={screenTexture} color="#FFFFFF" toneMapped={false} />
          ) : (
            <meshBasicMaterial key="blank" color="#080A09" />
          )}
        </mesh>
      </group>
    </group>
  );
};

interface Tablet3DProps {
  screenTexture: THREE.Texture | null;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}

/** Slim Diamond-Chamfered 3D Pro Tablet displaying real ERP UI cleanly. */
export const Tablet3D: React.FC<Tablet3DProps> = ({
  screenTexture,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}) => {
  const screenW = 2.4;
  const screenH = (screenW * 9) / 16; // 1.35
  const bodyW = screenW + 0.16;
  const bodyH = screenH + 0.16;
  const depth = 0.042;

  const bodyGeo = useMemo(() => createExtrudedRoundedBox(bodyW, bodyH, depth, 0.11, 0.012), [bodyW, bodyH]);

  useEffect(() => {
    return () => bodyGeo.dispose();
  }, [bodyGeo]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh geometry={bodyGeo}>
        <meshPhysicalMaterial color="#253449" metalness={0.84} roughness={0.24} clearcoat={0.55} />
      </mesh>
      <mesh position={[0, 0, depth / 2 + 0.018]}>
        <planeGeometry args={[bodyW - 0.05, bodyH - 0.05]} />
        <meshPhysicalMaterial color="#05070B" roughness={0.12} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0, depth / 2 + 0.023]}>
        <planeGeometry args={[screenW, screenH]} />
        {screenTexture ? (
          <meshBasicMaterial key="textured" map={screenTexture} color="#FFFFFF" toneMapped={false} />
        ) : (
          <meshBasicMaterial key="blank" color="#080A09" />
        )}
      </mesh>
    </group>
  );
};

/** Luminous 3D Energy Tube Arcs + Animated Data Pulses connecting two devices cleanly. */
export const DataSyncArcs3D: React.FC<{
  progress: number;
  pulseOffset: number;
  start?: [number, number, number];
  end?: [number, number, number];
  bendOffset?: [number, number, number];
}> = ({
  progress,
  pulseOffset,
  start = [-1.15, 0.72, 0.35],
  end = [1.05, 0.85, 0.55],
  bendOffset = [0, 0.55, 0.4],
}) => {
  const sx = start[0];
  const sy = start[1];
  const sz = start[2];
  const ex = end[0];
  const ey = end[1];
  const ez = end[2];
  const bx = bendOffset[0];
  const by = bendOffset[1];
  const bz = bendOffset[2];

  const { upperTube, lowerTube, curveA, curveB } = useMemo(() => {
    const mx = (sx + ex) / 2;
    const my = (sy + ey) / 2;
    const mz = (sz + ez) / 2;
    const cA = new THREE.CatmullRomCurve3([
      new THREE.Vector3(sx, sy, sz),
      new THREE.Vector3(mx + bx, my + by, mz + bz),
      new THREE.Vector3(ex, ey, ez),
    ]);
    const cB = new THREE.CatmullRomCurve3([
      new THREE.Vector3(sx, sy - 0.14, sz + 0.08),
      new THREE.Vector3(mx + bx * 1.25, my + by - 0.18, mz + bz + 0.15),
      new THREE.Vector3(ex, ey - 0.14, ez + 0.05),
    ]);
    return {
      upperTube: new THREE.TubeGeometry(cA, 48, 0.016, 12, false),
      lowerTube: new THREE.TubeGeometry(cB, 48, 0.011, 12, false),
      curveA: cA,
      curveB: cB,
    };
  }, [sx, sy, sz, ex, ey, ez, bx, by, bz]);

  useEffect(() => {
    return () => {
      upperTube.dispose();
      lowerTube.dispose();
    };
  }, [upperTube, lowerTube]);

  const opacity = Math.min(1, Math.max(0, progress));
  const t1 = (pulseOffset * 0.9) % 1;
  const t2 = (pulseOffset * 0.9 + 0.5) % 1;
  const pt1 = curveA.getPointAt(t1);
  const pt2 = curveB.getPointAt(1 - t2);

  if (opacity <= 0.01) return null;

  return (
    <group>
      <mesh geometry={upperTube}>
        <meshBasicMaterial color={BRAND.azureBright} transparent opacity={opacity * 0.72} />
      </mesh>
      <mesh geometry={lowerTube}>
        <meshBasicMaterial color={BRAND.cyanAccent} transparent opacity={opacity * 0.55} />
      </mesh>
      {/* Traveling Data Nodes */}
      <mesh position={[pt1.x, pt1.y, pt1.z]}>
        <sphereGeometry args={[0.058, 16, 16]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[pt1.x, pt1.y, pt1.z]}>
        <sphereGeometry args={[0.105, 16, 16]} />
        <meshBasicMaterial color={BRAND.azureBright} transparent opacity={0.45 * opacity} />
      </mesh>
      <mesh position={[pt2.x, pt2.y, pt2.z]}>
        <sphereGeometry args={[0.048, 16, 16]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[pt2.x, pt2.y, pt2.z]}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshBasicMaterial color={BRAND.cyanAccent} transparent opacity={0.45 * opacity} />
      </mesh>
    </group>
  );
};
