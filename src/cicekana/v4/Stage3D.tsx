import React, { useEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useContactShadowTexture } from "./screens";
import { BRAND } from "./theme";

interface CameraRigProps {
  position: [number, number, number];
  target: [number, number, number];
  fov?: number;
}

/** Deterministic Remotion-safe camera controller driven strictly by props/frame. */
export const CameraRig3D: React.FC<CameraRigProps> = ({ position, target, fov = 34 }) => {
  const camera = useThree((s) => s.camera as THREE.PerspectiveCamera);

  camera.position.set(position[0], position[1], position[2]);
  camera.lookAt(target[0], target[1], target[2]);
  if (camera.fov !== fov) {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }

  return null;
};

/**
 * Procedural softbox HDR-like studio reflection map via PMREMGenerator.
 * Gives brushed aluminum hardware crisp specular highlights without external .hdr assets.
 */
export const StudioEnvironment3D: React.FC<{
  mode?: "dark" | "light";
  intensity?: number;
}> = ({ mode = "light", intensity = 1.0 }) => {
  const { gl, scene } = useThree();

  const envRT = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(mode === "dark" ? "#051428" : "#DCE7F5");

    // Large overhead & front-angled studio softbox canopy so keyboard deck & metallic bevels gleam
    const topLight = new THREE.Mesh(
      new THREE.PlaneGeometry(26, 22),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(mode === "dark" ? "#D6E8FF" : "#FFFFFF").multiplyScalar(
          mode === "dark" ? 2.8 : 2.9
        ),
        side: THREE.DoubleSide,
      })
    );
    topLight.position.set(0, 7.5, 4);
    topLight.rotation.x = Math.PI / 2.3;
    envScene.add(topLight);

    // Front horizon bounce strip to reveal laptop lip & keycap rims
    const frontBounce = new THREE.Mesh(
      new THREE.PlaneGeometry(22, 6),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(mode === "dark" ? "#7DB9FF" : "#FFFFFF").multiplyScalar(
          mode === "dark" ? 1.65 : 1.85
        ),
        side: THREE.DoubleSide,
      })
    );
    frontBounce.position.set(0, 1.5, 10);
    envScene.add(frontBounce);

    // Azure rim light strip on left
    const leftRim = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 12),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(BRAND.azureBright).multiplyScalar(mode === "dark" ? 2.8 : 1.7),
        side: THREE.DoubleSide,
      })
    );
    leftRim.position.set(-7, 2, 2);
    leftRim.rotation.y = Math.PI / 2.2;
    envScene.add(leftRim);

    // Cool silver fill strip on right
    const rightFill = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 12),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(mode === "dark" ? "#93C5FD" : "#F8FAFC").multiplyScalar(1.8),
        side: THREE.DoubleSide,
      })
    );
    rightFill.position.set(7, 2.5, 3);
    rightFill.rotation.y = -Math.PI / 2.2;
    envScene.add(rightFill);

    const target = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return target;
  }, [gl, mode]);

  useEffect(() => {
    scene.environment = envRT.texture;
    if ("environmentIntensity" in scene) {
      (scene as THREE.Scene & { environmentIntensity: number }).environmentIntensity = intensity;
    }
    return () => {
      scene.environment = null;
      envRT.dispose();
    };
  }, [scene, envRT, intensity]);

  return (
    <>
      <ambientLight intensity={mode === "dark" ? 0.55 : 0.95} color="#EAF2FF" />
      <directionalLight
        position={[4.5, 6.5, 5.5]}
        intensity={mode === "dark" ? 1.85 : 2.1}
        color="#FFFFFF"
      />
      <directionalLight
        position={[-5, 3.5, 2]}
        intensity={mode === "dark" ? 1.9 : 1.15}
        color={BRAND.azureBright}
      />
      <directionalLight position={[0, -3, 4]} intensity={0.45} color={BRAND.cyanAccent} />
    </>
  );
};

export const ContactShadowMesh: React.FC<{
  position?: [number, number, number];
  scale?: [number, number, number];
  opacity?: number;
}> = ({ position = [0, -0.02, 0.8], scale = [4.6, 3.2, 1], opacity = 0.72 }) => {
  const shadowTex = useContactShadowTexture();
  if (!shadowTex) return null;

  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]} scale={scale}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial
        map={shadowTex}
        transparent
        opacity={opacity}
        depthWrite={false}
      />
    </mesh>
  );
};
