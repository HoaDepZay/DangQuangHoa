// src/components/StoryScene3D.jsx
import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export const StoryScene3D = ({ scrollProgressRef }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    scene.fog = new THREE.FogExp2(0x000000, 0.048);

    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.4, 9);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // === 1. Core Architectural Sculpture ===
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const outerGeo = new THREE.IcosahedronGeometry(2.35, 1);
    const outerWire = new THREE.WireframeGeometry(outerGeo);
    const outerMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.22,
    });
    const outerMesh = new THREE.LineSegments(outerWire, outerMat);
    coreGroup.add(outerMesh);

    const innerGeo = new THREE.OctahedronGeometry(1.15, 0);
    const innerWire = new THREE.WireframeGeometry(innerGeo);
    const innerMat = new THREE.LineBasicMaterial({
      color: 0xd4d4d8,
      transparent: true,
      opacity: 0.4,
    });
    const innerMesh = new THREE.LineSegments(innerWire, innerMat);
    coreGroup.add(innerMesh);

    // === 2. Orbital System Rings ===
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.16,
    });
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xa1a1aa,
      transparent: true,
      opacity: 0.12,
    });

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(3.4, 0.01, 8, 110),
      ringMat1
    );
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.12;

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(4.2, 0.008, 8, 110),
      ringMat2
    );
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.y = Math.PI * 0.35;

    const ring3 = new THREE.Mesh(
      new THREE.TorusGeometry(5.1, 0.006, 8, 120),
      ringMat2
    );
    ring3.rotation.x = Math.PI * 0.15;
    ring3.rotation.z = Math.PI * 0.25;

    coreGroup.add(ring1, ring2, ring3);

    // === 3. Spatial Perspective Grid ===
    const grid = new THREE.GridHelper(60, 48, 0x3f3f46, 0x18181b);
    grid.position.y = -4.2;
    grid.position.z = -8;
    scene.add(grid);

    // === 4. Deep-Space Monochrome Particle Field ===
    const particleCount = 650;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 34;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 34 - 4;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.045,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // === Interaction & Animation State ===
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let smoothScroll = 0;

    const handlePointerMove = (e) => {
      mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let frameId;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      const targetScroll = scrollProgressRef?.current ?? 0;
      smoothScroll += (targetScroll - smoothScroll) * 0.06;

      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Scroll-driven camera choreography across the 6 chapters
      const camX = Math.sin(smoothScroll * Math.PI * 1.6) * 2.2 + mouse.x * 0.65;
      const camY = 0.4 + Math.sin(smoothScroll * Math.PI) * 1.2 - mouse.y * 0.45;
      const camZ = 9.0 - smoothScroll * 5.2;

      camera.position.set(camX, camY, camZ);
      camera.lookAt(
        Math.sin(smoothScroll * Math.PI) * 0.4,
        -smoothScroll * 0.3,
        -1.5
      );

      // Sculpture & rings evolve along the story
      coreGroup.position.x = 1.6 - smoothScroll * 3.2;
      coreGroup.position.y = Math.sin(elapsed * 0.5) * 0.15;
      coreGroup.rotation.y = elapsed * 0.12 + smoothScroll * Math.PI * 2.2;
      coreGroup.rotation.x = smoothScroll * Math.PI * 0.7;

      const scale = 1 + Math.sin(smoothScroll * Math.PI) * 0.25;
      coreGroup.scale.setScalar(scale);

      innerMesh.rotation.y = -elapsed * 0.28;
      innerMesh.rotation.z = elapsed * 0.18;

      ring1.rotation.z = elapsed * 0.08;
      ring2.rotation.z = -elapsed * 0.06;
      ring3.rotation.y = elapsed * 0.05;

      // Subtle grid drift
      grid.position.z = -8 + (smoothScroll * 10) % 2;

      // Slow particle drift
      particles.rotation.y = elapsed * 0.015 + smoothScroll * 0.3;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      outerGeo.dispose();
      outerWire.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerWire.dispose();
      innerMat.dispose();
      ring1.geometry.dispose();
      ring2.geometry.dispose();
      ring3.geometry.dispose();
      ringMat1.dispose();
      ringMat2.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
};
