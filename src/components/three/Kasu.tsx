"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { live } from "@/lib/live";
import { makeCoinTexture } from "./geometry";

const N = 29;
const COIN_R = 0.17;
const dummy = new THREE.Object3D();

/** Kasu mala — a Kerala coin necklace that strings itself together on scroll. */
export default function Kasu() {
  const group = useRef<THREE.Group>(null);
  const coins = useRef<THREE.InstancedMesh>(null);
  const chain = useRef<THREE.Mesh>(null);
  const viewport = useThree((s) => s.viewport);

  const { coinGeo, coinMat, chainGeo, chainMat, pts } = useMemo(() => {
    const coinGeo = new THREE.CylinderGeometry(COIN_R, COIN_R, 0.026, 64, 1);
    coinGeo.rotateX(Math.PI / 2);
    coinGeo.rotateZ(Math.PI / 2);
    const coinMat = new THREE.MeshPhysicalMaterial({
      color: "#f3c46a",
      metalness: 1,
      roughness: 0.2,
      bumpMap: makeCoinTexture(),
      bumpScale: 3,
      envMapIntensity: 1.5,
      clearcoat: 0.3,
    });
    const pts = Array.from({ length: N }, (_, i) => {
      const u = (i / (N - 1)) * 2 - 1;
      return new THREE.Vector3(u * 2.05, -0.78 + 1.3 * u * u, -Math.abs(u) * 0.14);
    });
    const chainPts = [
      new THREE.Vector3(-2.35, 2.2, -0.35),
      ...pts.map((p) => p.clone().add(new THREE.Vector3(0, COIN_R * 0.95, 0.01))),
      new THREE.Vector3(2.35, 2.2, -0.35),
    ];
    const chainGeo = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(chainPts),
      400,
      0.012,
      8,
      false,
    );
    const chainMat = new THREE.MeshStandardMaterial({
      color: "#f3c46a",
      metalness: 1,
      roughness: 0.25,
    });
    return { coinGeo, coinMat, chainGeo, chainMat, pts };
  }, []);

  useFrame((state, delta) => {
    const k = live.cur.kasu;
    const g = group.current!;
    g.visible = k > 0.002;
    if (!g.visible) return;
    const fit = Math.min(0.86, (viewport.width * 0.92) / 4.6);
    g.scale.setScalar(fit);
    g.position.y = 0.22 + (0.86 - fit) * 0.3;

    const time = state.clock.elapsedTime;
    const mid = (N - 1) / 2;
    for (let i = 0; i < N; i++) {
      const u = Math.abs(i - mid) / mid; // 0 centre → 1 ends
      const p = Math.min(1, Math.max(0, (k - u * 0.35) / 0.65));
      const e = 1 - Math.pow(1 - p, 3);
      const base = pts[i];
      dummy.position.set(base.x, base.y + (1 - e) * 1.4, base.z + (i % 2) * 0.004);
      dummy.rotation.set(
        Math.sin(time * 0.9 + i) * 0.08,
        (1 - e) * Math.PI * 1.5 + Math.sin(time * 0.7 + i * 0.6) * 0.22,
        Math.sin(time * 1.3 + i * 0.45) * 0.05 + (base.x * 0.08),
      );
      dummy.scale.setScalar(Math.max(0.0001, e));
      dummy.updateMatrix();
      coins.current!.setMatrixAt(i, dummy.matrix);
    }
    coins.current!.instanceMatrix.needsUpdate = true;

    const idx = chainGeo.index!.count;
    const reveal = Math.min(1, Math.max(0, (k - 0.05) / 0.7));
    chainGeo.setDrawRange(0, Math.floor((idx * reveal) / 6) * 6);
    void delta;
  });

  return (
    <group ref={group} visible={false}>
      <instancedMesh ref={coins} args={[coinGeo, coinMat, N]} frustumCulled={false} />
      <mesh ref={chain} geometry={chainGeo} material={chainMat} frustumCulled={false} />
    </group>
  );
}
