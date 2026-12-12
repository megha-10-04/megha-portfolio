
"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";


const PROJECTS = [
  {
    title: "AI STUDENT COACH",
    subtitle: "AI • PRODUCTIVITY • MOBILE",
    description: "An AI-powered student companion for study, expenses and mood tracking.",
    color: "#173b59",
    upcoming: false,
  },
  {
    title: "AI PHOTOBOOTH",
    subtitle: "PYTHON • COMPUTER VISION",
    description: "An interactive photobooth experiment using computer vision.",
    color: "#244b55",
    upcoming: false,
  },
  {
    title: "WHATSAPP AUTOMATION",
    subtitle: "PYTHON • AUTOMATION",
    description: "A Python-based workflow for automating WhatsApp messaging.",
    color: "#35445d",
    upcoming: false,
  },
  {
    title: "EXPERIMENT 04",
    subtitle: "UPCOMING PROJECT",
    description: "A new project space reserved for a future experiment.",
    color: "#26364c",
    upcoming: true,
  },
  {
    title: "EXPERIMENT 05",
    subtitle: "UPCOMING PROJECT",
    description: "A new project space reserved for a future experiment.",
    color: "#344052",
    upcoming: true,
  },
  {
    title: "EXPERIMENT 06",
    subtitle: "UPCOMING PROJECT",
    description: "A new project space reserved for a future experiment.",
    color: "#263b50",
    upcoming: true,
  },
  {
    title: "EXPERIMENT 07",
    subtitle: "UPCOMING PROJECT",
    description: "A new project space reserved for a future experiment.",
    color: "#35445d",
    upcoming: true,
  },
];


function createCardTexture(project: (typeof PROJECTS)[number]) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;

  const ctx = canvas.getContext("2d")!;

  // Background
  const gradient = ctx.createLinearGradient(0, 0, 1024, 640);
  gradient.addColorStop(0, "#07101e");
  gradient.addColorStop(1, project.color);

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1024, 640);

  // Subtle orbital circles
  ctx.strokeStyle = "rgba(150,220,255,0.12)";
  ctx.lineWidth = 2;

  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(820, 270, 70 + i * 65, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Project number
  ctx.fillStyle = "#6bdcff";
  ctx.font = "24px monospace";
  ctx.fillText(
    `PROJECT 0${PROJECTS.indexOf(project) + 1}`,
    65,
    90
  );

  // Title
  ctx.fillStyle = "#f3f7ff";
  ctx.font = "bold 62px Arial";
  ctx.fillText(project.title, 65, 220);

  // Subtitle
  ctx.fillStyle = "#8edcf4";
  ctx.font = "24px monospace";
  ctx.fillText(project.subtitle, 65, 290);

  // Description
  ctx.fillStyle = "rgba(240,245,255,0.7)";
  ctx.font = "26px Arial";

  const words = project.description.split(" ");
  let line = "";
  let y = 390;

  for (const word of words) {
    const testLine = line + word + " ";

    if (ctx.measureText(testLine).width > 850) {
      ctx.fillText(line, 65, y);
      line = word + " ";
      y += 42;
    } else {
      line = testLine;
    }
  }

  ctx.fillText(line, 65, y);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  return texture;
}

export default function ProjectGallery3D() {
    const mountRef = useRef<HTMLDivElement>(null);
    const selectedRef = useRef<number | null>(null);

    const [selectedProject, setSelectedProject] = useState<number | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    );

    camera.position.set(0, 0, 9);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    mount.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambientLight);

    const mainLight = new THREE.PointLight(0x65dfff, 45);
    mainLight.position.set(3, 4, 6);
    scene.add(mainLight);

    // Cards
    const cards: THREE.Mesh[] = [];

    PROJECTS.forEach((project, index) => {
      const geometry = new THREE.PlaneGeometry(5.2, 3.25);

      const material = new THREE.MeshStandardMaterial({
        map: createCardTexture(project),
        roughness: 0.55,
        metalness: 0.25,
        side: THREE.DoubleSide,
      });

      const card = new THREE.Mesh(geometry, material);

    // 3D orbital helix arrangement
      const angle = index * 1.15;
      const radius = 3.6;

      card.position.set(
        Math.sin(angle) * radius,
        12 - index * 4,
        Math.cos(angle) * radius
      );

      // Keep the readable front facing the camera
      card.rotation.y = 0;

      // Give each portal a subtle individual tilt
      card.rotation.z = Math.sin(angle) * 0.06;

      card.userData.projectIndex = index;

      scene.add(card);
      cards.push(card);
    });

    // Central orbital axis
    const axisGeometry = new THREE.CylinderGeometry(
      0.008,
      0.008,
      12,
      30
    );

    const axisMaterial = new THREE.MeshBasicMaterial({
      color: 0x39cfff,
      transparent: true,
      opacity: 0.35,
    });

    const axis = new THREE.Mesh(axisGeometry, axisMaterial);
    scene.add(axis);

    // Click detection
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    let scrollProgress = 0;

    const handleClick = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();

      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);

      const intersections = raycaster.intersectObjects(cards);

      if (intersections.length > 0) {
        const index = intersections[0].object.userData.projectIndex;

        const nextSelected =
            selectedRef.current === index ? null : index;

        selectedRef.current = nextSelected;
        setSelectedProject(nextSelected);
      }
    };

    renderer.domElement.addEventListener("pointerdown", handleClick);

    // Scroll progress from the existing section
    const handleScroll = () => {
      const section = document.getElementById("project-universe");
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;

      if (distance <= 0) return;

      scrollProgress = THREE.MathUtils.clamp(
        -rect.top / distance,
        0,
        1
      );
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // Animation
    let animationFrame = 0;

        const animate = () => {
      animationFrame = requestAnimationFrame(animate);

    const orbitAngle =
        scrollProgress * (PROJECTS.length - 1) * 1.15;

      const targetX = Math.sin(orbitAngle) * 3.6;
      const targetY = 12 - scrollProgress * 24;
      const targetZ = Math.cos(orbitAngle) * 3.6 + 9;

      if (selectedRef.current === null) {
        camera.position.x = THREE.MathUtils.lerp(
            camera.position.x,
            targetX,
            0.045
          );

          camera.position.y = THREE.MathUtils.lerp(
            camera.position.y,
            targetY,
            0.045
          );

          camera.position.z = THREE.MathUtils.lerp(
            camera.position.z,
            targetZ,
            0.045
          );

        camera.position.y = THREE.MathUtils.lerp(
          camera.position.y,
          targetY,
          0.045
        );

        camera.position.z = THREE.MathUtils.lerp(
          camera.position.z,
          9,
          0.045
        );
      } else {
        const focusedCard = cards[selectedRef.current];
        const targetPosition = focusedCard.position;

        camera.position.x = THREE.MathUtils.lerp(
          camera.position.x,
          targetPosition.x,
          0.045
        );

        camera.position.y = THREE.MathUtils.lerp(
          camera.position.y,
          targetPosition.y,
          0.045
        );

        camera.position.z = THREE.MathUtils.lerp(
          camera.position.z,
          targetPosition.z + 6,
          0.045
        );
      }

        camera.lookAt(
        selectedRef.current === null
          ? new THREE.Vector3(targetX, targetY, 0)
          : cards[selectedRef.current].position
      );

      cards.forEach((card, index) => {
        const isSelected = selectedRef.current === index;
        const targetScale = isSelected ? 1.16 : 1;

        card.scale.x = THREE.MathUtils.lerp(
          card.scale.x,
          targetScale,
          0.06
        );

        card.scale.y = THREE.MathUtils.lerp(
          card.scale.y,
          targetScale,
          0.06
        );
      });

      renderer.render(scene, camera);
    };

    animate();

    // Responsive canvas
    const resizeObserver = new ResizeObserver(() => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    });

    resizeObserver.observe(mount);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener("scroll", handleScroll);
      renderer.domElement.removeEventListener("pointerdown", handleClick);

      resizeObserver.disconnect();

      cards.forEach((card) => {
        card.geometry.dispose();

        const material = card.material as THREE.MeshStandardMaterial;
        material.map?.dispose();
        material.dispose();
      });

      axisGeometry.dispose();
      axisMaterial.dispose();

      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <div
        ref={mountRef}
        className="absolute inset-0 z-10"
      />

      {selectedProject !== null && (
        <button
          type="button"
          onClick={() => {
            selectedRef.current = null;
            setSelectedProject(null);
        }}
          className="absolute right-6 top-6 z-30 border border-cyan-300/40 px-5 py-3 font-mono text-xs tracking-widest text-cyan-100 hover:bg-cyan-300/10"
        >
          CLOSE ×
        </button>
      )}
    </div>
  );
}
