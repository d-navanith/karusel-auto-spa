import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Sparkles,
  Droplets,
  ShieldCheck,
  Layers,
  Zap,
  Compass,
  ArrowUpRight,
  RotateCcw
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/**
 * KARUSEL 360° SCROLL-DRIVEN VEHICLE SHOWCASE
 * --------------------------------------------
 * Asset Priority & Locations:
 * 1. Primary 3D GLB Model: /public/assets/karusel-car.glb (served at /assets/karusel-car.glb)
 * 2. Fallback 3D GLB Model: /public/models/vehicle_showcase.glb
 * 3. Optional Numbered 360° Image Sequence Fallback:
 *    /public/assets/showcase-frames/frame_001.jpg ... frame_072.jpg (72 frames, 5° per frame)
 * 4. Studio Visual Reference & Static Fallback: /public/assets/showcase-reference.jpg
 */

const CHAPTERS = [
  {
    id: 1,
    chapterNum: '01',
    label: 'PRECISION CAR CARE',
    title: 'Precision Car Care',
    desc: 'Inspecție optică sub reflectoare de studio și decontaminare chimică a întregii caroserii.',
    angle: '0° – 72°',
    icon: Sparkles
  },
  {
    id: 2,
    chapterNum: '02',
    label: 'EXTERIOR WASHING',
    title: 'Exterior Washing',
    desc: 'Tunel automat german WashTec de 32m, spumă activă 85 Bar și clătire 100% cu apă osmozată.',
    angle: '72° – 144°',
    icon: Droplets
  },
  {
    id: 3,
    chapterNum: '03',
    label: 'INTERIOR DEEP CLEANING',
    title: 'Interior Deep Cleaning',
    desc: 'Hală încălzită SpaHub 600mp cu 2-3 operatori dedicați, extracție abur și igienizare ozon.',
    angle: '144° – 216°',
    icon: Layers
  },
  {
    id: 4,
    chapterNum: '04',
    label: 'PREMIUM PAINT PROTECTION',
    title: 'Premium Paint Protection',
    desc: 'Protecție ceramică 9H și tratament hidrofob RainTecs cu luciu oglindă și protecție UV.',
    angle: '216° – 288°',
    icon: ShieldCheck
  },
  {
    id: 5,
    chapterNum: '05',
    label: 'PROFESSIONAL DETAILING',
    title: 'Professional Detailing',
    desc: 'Corecție lac în 1-3 pași cu mașini Rupes, detailing jante forjate și etriere de frână.',
    angle: '288° – 360°',
    icon: Zap
  }
];

// Procedural industrial dark concrete texture with subtle wet variation
function createConcreteTexture(isRoughness = false) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = isRoughness ? '#505050' : '#181a1f';
  ctx.fillRect(0, 0, size, size);

  // Organic concrete blotches & wet reflections
  for (let i = 0; i < 420; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 10 + Math.random() * 55;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    if (isRoughness) {
      // Darker = glossier wet spots, lighter = matte dry concrete
      const v = Math.random() > 0.48 ? 28 : 145;
      g.addColorStop(0, `rgba(${v},${v},${v},0.35)`);
      g.addColorStop(1, 'rgba(80,80,80,0)');
    } else {
      const v = 16 + Math.floor(Math.random() * 24);
      g.addColorStop(0, `rgba(${v},${v + 1},${v + 3},0.3)`);
      g.addColorStop(1, 'rgba(20,22,26,0)');
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle architectural concrete panel seams
  ctx.strokeStyle = isRoughness ? 'rgba(200,200,200,0.25)' : 'rgba(5,6,8,0.6)';
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, size, size);
  ctx.beginPath();
  ctx.moveTo(size / 2, 0);
  ctx.lineTo(size / 2, size);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

// Soft radial gradient texture for mist & contact shadow
function createRadialGlowTexture(innerColor, outerColor) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.45, outerColor);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

// Build virtual HDR studio environment matching the red-orange LED reference studio
function createStudioEnvironmentMap(renderer) {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x050608);

  // Overhead cool studio softbox strips (gives sleek white specular highlights along roof & hood)
  const topSoftboxMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.45, 2.6) });
  const topStrip1 = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 0.55), topSoftboxMat);
  topStrip1.position.set(0, 5.2, 0.4);
  topStrip1.rotation.x = Math.PI / 2;
  envScene.add(topStrip1);

  const topStrip2 = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 0.35), topSoftboxMat);
  topStrip2.position.set(0, 4.9, -2.2);
  topStrip2.rotation.x = Math.PI / 2.2;
  envScene.add(topStrip2);

  // Fiery Red-Orange LED studio light bars for authentic glossy black bodywork reflections
  const redLedMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(5.5, 1.1, 0.25) });

  // Horizontal side reflection bars (left & right — creates dramatic red lines across fenders & doors)
  const leftBar = new THREE.Mesh(new THREE.PlaneGeometry(8.0, 0.3), redLedMat);
  leftBar.position.set(-5.5, 1.5, -0.5);
  leftBar.rotation.y = Math.PI / 2;
  envScene.add(leftBar);

  const rightBar = new THREE.Mesh(new THREE.PlaneGeometry(8.0, 0.3), redLedMat);
  rightBar.position.set(5.5, 1.5, -0.5);
  rightBar.rotation.y = -Math.PI / 2;
  envScene.add(rightBar);

  // Front & back red-orange horizontal accent strips
  const backBar = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 0.28), redLedMat);
  backBar.position.set(0, 1.8, -5.5);
  envScene.add(backBar);

  const frontWarmFill = new THREE.Mesh(
    new THREE.PlaneGeometry(7.0, 0.4),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.55, 0.18) })
  );
  frontWarmFill.position.set(0, 1.4, 5.8);
  frontWarmFill.rotation.y = Math.PI;
  envScene.add(frontWarmFill);

  // Vertical back reflection poles
  [-2.6, 0, 2.6].forEach((x) => {
    const vBar = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 4.4), redLedMat);
    vBar.position.set(x, 1.9, -5.2);
    envScene.add(vBar);
  });

  // Glowing turntable ring reflection from below
  const ringReflect = new THREE.Mesh(
    new THREE.RingGeometry(2.6, 3.05, 64),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(4.5, 0.85, 0.2),
      side: THREE.DoubleSide
    })
  );
  ringReflect.rotation.x = -Math.PI / 2;
  ringReflect.position.y = -0.35;
  envScene.add(ringReflect);

  const envRT = pmremGenerator.fromScene(envScene, 0.04);
  pmremGenerator.dispose();
  return envRT;
}

export default function Showcase360({ onOpenBooking }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const threeRefs = useRef({
    scene: null,
    camera: null,
    renderer: null,
    carGroup: null,
    envRT: null,
    ledMaterials: [],
    mistPlanes: [],
    animationFrameId: null,
    targetRotationY: -Math.PI * 0.68,
    currentRotationY: -Math.PI * 0.68,
    initialOffset: -Math.PI * 0.68,
    isVisible: true
  });

  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [currentDegrees, setCurrentDegrees] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [modelLoading, setModelLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [webglError, setWebglError] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Detect prefers-reduced-motion
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      setReducedMotion(mq.matches);
      const listener = (e) => setReducedMotion(e.matches);
      mq.addEventListener('change', listener);
      return () => mq.removeEventListener('change', listener);
    }
  }, []);

  // 1. INITIALIZE THREE.JS STUDIO & 3D VEHICLE
  useEffect(() => {
    if (!canvasRef.current) return;

    const isMobile = window.innerWidth < 768;
    const width = sectionRef.current?.clientWidth || window.innerWidth;
    const height = sectionRef.current?.clientHeight || window.innerHeight;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current,
        antialias: !isMobile,
        alpha: false,
        powerPreference: 'high-performance'
      });
    } catch (err) {
      console.warn('WebGL unavailable, showing static studio fallback:', err);
      setWebglError(true);
      setModelLoading(false);
      return;
    }

    // Pass updateStyle=false so CSS (w-full h-full) always controls canvas size on resize!
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.setSize(width, height, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    // SCENE & ENVIRONMENT REFLECTIONS
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060709);
    scene.fog = new THREE.FogExp2(0x060709, 0.055);

    const envRT = createStudioEnvironmentMap(renderer);
    scene.environment = envRT.texture;

    // Mathematical bounding-fit camera framing for ANY viewport aspect ratio (mobile portrait, landscape, tablet, desktop)
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 80);
    const updateCameraForSize = (w, h) => {
      const asp = Math.max(0.35, w / Math.max(1, h));
      const isNarrow = asp < 1.05;
      const fov = isNarrow ? 44 : 35;
      camera.fov = fov;
      camera.aspect = asp;

      // Fit turntable + car width (~2.75 half-width) cleanly across horizontal FOV
      const vFovRad = (fov * Math.PI) / 180;
      const hFovRad = 2 * Math.atan(Math.tan(vFovRad / 2) * asp);
      const fitZ = (2.75 / Math.tan(hFovRad / 2)) * 1.04;
      const camZ = Math.max(6.45, Math.min(fitZ, 13.8));
      const camY = isNarrow ? 1.72 + (camZ - 6.45) * 0.12 : h < 500 ? 1.45 : 1.72;

      camera.position.set(0, camY, camZ);
      camera.lookAt(0, isNarrow ? 0.24 : 0.32, 0);
      camera.updateProjectionMatrix();
    };
    updateCameraForSize(width, height);

    // STATIONARY STUDIO GROUP (Never rotates)
    const studioGroup = new THREE.Group();
    scene.add(studioGroup);

    // ROTATING VEHICLE GROUP (Directly synchronized to scroll)
    const carGroup = new THREE.Group();
    const initialOffset = -Math.PI * 0.68; // Sleek 3/4 sports coupe stance
    carGroup.rotation.y = initialOffset;
    scene.add(carGroup);

    // =========================================================================
    // 2. INDUSTRIAL CONCRETE STUDIO WALLS & WET FLOOR (Matching Reference)
    // =========================================================================
    const wallDiffuseTex = createConcreteTexture(false);
    wallDiffuseTex.repeat.set(3, 2);
    const wallRoughTex = createConcreteTexture(true);
    wallRoughTex.repeat.set(3, 2);

    const wallMat = new THREE.MeshStandardMaterial({
      map: wallDiffuseTex,
      roughnessMap: wallRoughTex,
      color: 0x262930,
      roughness: 0.78,
      metalness: 0.18
    });

    // Center recessed back wall
    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 6.2), wallMat);
    backWall.position.set(0, 2.7, -4.85);
    studioGroup.add(backWall);

    // Protruding architectural concrete pillars framing the center alcove
    const pillarGeo = new THREE.BoxGeometry(0.95, 6.2, 0.95);
    const leftPillar = new THREE.Mesh(pillarGeo, wallMat);
    leftPillar.position.set(-2.95, 2.7, -4.35);
    studioGroup.add(leftPillar);

    const rightPillar = new THREE.Mesh(pillarGeo, wallMat);
    rightPillar.position.set(2.95, 2.7, -4.35);
    studioGroup.add(rightPillar);

    // Angled left & right studio wing walls
    const leftWing = new THREE.Mesh(new THREE.PlaneGeometry(7.0, 6.2), wallMat);
    leftWing.position.set(-5.6, 2.7, -2.1);
    leftWing.rotation.y = Math.PI * 0.34;
    studioGroup.add(leftWing);

    const rightWing = new THREE.Mesh(new THREE.PlaneGeometry(7.0, 6.2), wallMat);
    rightWing.position.set(5.6, 2.7, -2.1);
    rightWing.rotation.y = -Math.PI * 0.34;
    studioGroup.add(rightWing);

    // Wet-look dark concrete studio floor catching red-orange reflections
    const floorDiffuseTex = createConcreteTexture(false);
    floorDiffuseTex.repeat.set(6, 6);
    const floorRoughTex = createConcreteTexture(true);
    floorRoughTex.repeat.set(6, 6);

    const floorMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(36, 36),
      new THREE.MeshPhysicalMaterial({
        map: floorDiffuseTex,
        roughnessMap: floorRoughTex,
        color: 0x0e1014,
        roughness: 0.34,
        metalness: 0.55,
        clearcoat: 0.65,
        clearcoatRoughness: 0.28,
        envMapIntensity: 1.4
      })
    );
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -0.13;
    floorMesh.receiveShadow = true;
    studioGroup.add(floorMesh);

    // =========================================================================
    // 3. CIRCULAR DISPLAY PLATFORM WITH SEGMENTED RIM & RED-ORANGE LED RING
    // =========================================================================
    const platformInnerRadius = 2.52;
    const platformOuterRadius = 3.06;
    const platformHeight = 0.12;

    // Inner dark satin metallic turntable deck (clean dark obsidian — no starburst artifact)
    const deckMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(platformInnerRadius, platformInnerRadius, platformHeight, 72),
      new THREE.MeshStandardMaterial({
        map: floorDiffuseTex,
        color: 0x121419,
        roughness: 0.62,
        metalness: 0.45,
        envMapIntensity: 0.45
      })
    );
    deckMesh.position.y = -platformHeight / 2;
    deckMesh.receiveShadow = true;
    studioGroup.add(deckMesh);

    // 24-segment dark metallic beveled outer apron (matches segmented turntable rim in reference)
    const apronSegments = 24;
    const apronMat = new THREE.MeshStandardMaterial({
      color: 0x1e2128,
      roughness: 0.52,
      metalness: 0.68,
      envMapIntensity: 0.65
    });
    const gapAngle = 0.018;
    const segArc = (Math.PI * 2) / apronSegments - gapAngle;

    for (let i = 0; i < apronSegments; i++) {
      const startTheta = i * ((Math.PI * 2) / apronSegments);
      const segGeo = new THREE.CylinderGeometry(
        platformInnerRadius + 0.08,
        platformOuterRadius,
        platformHeight + 0.01,
        4,
        1,
        false,
        startTheta,
        segArc
      );
      const segMesh = new THREE.Mesh(segGeo, apronMat);
      segMesh.position.y = -platformHeight / 2 - 0.005;
      segMesh.receiveShadow = true;
      studioGroup.add(segMesh);
    }

    // Glowing Red-Orange LED Circumference Ring (Core + Soft Bloom Halo)
    const ledMaterials = [];
    const ringCoreMat = new THREE.MeshStandardMaterial({
      color: 0xff6e3a,
      emissive: 0xff360e,
      emissiveIntensity: 4.5,
      roughness: 0.1,
      metalness: 0.1
    });
    ledMaterials.push(ringCoreMat);

    const ringCoreMesh = new THREE.Mesh(
      new THREE.TorusGeometry(platformInnerRadius + 0.035, 0.024, 16, 120),
      ringCoreMat
    );
    ringCoreMesh.rotation.x = Math.PI / 2;
    ringCoreMesh.position.y = 0.008;
    studioGroup.add(ringCoreMesh);

    const ringBloomMat = new THREE.MeshBasicMaterial({
      color: 0xff320a,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const ringBloomMesh = new THREE.Mesh(
      new THREE.TorusGeometry(platformInnerRadius + 0.035, 0.085, 16, 96),
      ringBloomMat
    );
    ringBloomMesh.rotation.x = Math.PI / 2;
    ringBloomMesh.position.y = 0.01;
    studioGroup.add(ringBloomMesh);

    // Subtle red-orange light pool spilled onto floor around platform perimeter
    const floorGlowTex = createRadialGlowTexture('rgba(255,58,20,0.45)', 'rgba(255,34,10,0.16)');
    const floorGlowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(8.8, 8.8),
      new THREE.MeshBasicMaterial({
        map: floorGlowTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    floorGlowPlane.rotation.x = -Math.PI / 2;
    floorGlowPlane.position.y = -0.122;
    studioGroup.add(floorGlowPlane);

    // Realistic Soft Radial Contact Shadow directly beneath the coupe
    const contactShadowTex = createRadialGlowTexture('rgba(0,0,0,0.92)', 'rgba(0,0,0,0.55)');
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(4.6, 2.55),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false
      })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.006;
    carGroup.add(contactShadow); // Rotates with the vehicle footprint

    // =========================================================================
    // 4. EXACT STUDIO RED-ORANGE LED LIGHT BAR LAYOUT (Matching Reference)
    // =========================================================================
    const barCoreMat = new THREE.MeshStandardMaterial({
      color: 0xff804d,
      emissive: 0xff3b12,
      emissiveIntensity: 4.8,
      roughness: 0.1
    });
    ledMaterials.push(barCoreMat);

    const barHaloMat = new THREE.MeshBasicMaterial({
      color: 0xff2e0c,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const addStudioLightBar = (w, h, d, x, y, z, rotY = 0) => {
      const group = new THREE.Group();
      const core = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), barCoreMat);
      const halo = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.14, h + 0.14, d + 0.14),
        barHaloMat
      );
      group.add(core);
      group.add(halo);
      group.position.set(x, y, z);
      group.rotation.y = rotY;
      studioGroup.add(group);
    };

    // 3 Vertical center back LED bars (left pillar inner edge, dead center, right pillar inner edge)
    addStudioLightBar(0.055, 2.75, 0.055, -2.15, 1.35, -4.32);
    addStudioLightBar(0.055, 2.55, 0.055, 0.0, 1.28, -4.76);
    addStudioLightBar(0.055, 2.75, 0.055, 2.15, 1.35, -4.32);

    // 2 Short horizontal upper LED bars inside center recess
    addStudioLightBar(1.2, 0.05, 0.05, -1.05, 2.08, -4.76);
    addStudioLightBar(1.2, 0.05, 0.05, 1.05, 2.08, -4.76);

    // 2 Long horizontal outer wing LED bars (left & right studio walls)
    addStudioLightBar(2.9, 0.06, 0.06, -4.65, 2.15, -2.65, Math.PI * 0.34);
    addStudioLightBar(2.9, 0.06, 0.06, 4.65, 2.15, -2.65, -Math.PI * 0.34);

    // =========================================================================
    // 5. CINEMATIC STUDIO LIGHTING RIG
    // =========================================================================
    // Overhead soft key light
    const keyLight = new THREE.DirectionalLight(0xeef4ff, 1.85);
    keyLight.position.set(0.4, 6.2, 2.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = isMobile ? 512 : 1024;
    keyLight.shadow.mapSize.height = isMobile ? 512 : 1024;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    // Dramatic red-orange rim lights echoing the studio LED bars (soft, no wall hotspots)
    const leftRedLight = new THREE.PointLight(0xff3814, 9, 14, 1.5);
    leftRedLight.position.set(-4.1, 1.5, -1.6);
    studioGroup.add(leftRedLight);

    const rightRedLight = new THREE.PointLight(0xff3814, 9, 14, 1.5);
    rightRedLight.position.set(4.1, 1.5, -1.6);
    studioGroup.add(rightRedLight);

    const backCenterRed = new THREE.PointLight(0xff3410, 10, 14, 1.5);
    backCenterRed.position.set(0, 1.6, -2.6);
    studioGroup.add(backCenterRed);

    // Subtle front-low rim fill so front grill, multi-spoke wheels & red calipers read cleanly
    const frontFillLight = new THREE.DirectionalLight(0xffd8cc, 0.75);
    frontFillLight.position.set(-1.8, 1.4, 5.2);
    scene.add(frontFillLight);

    // Subtle ambient base
    scene.add(new THREE.AmbientLight(0x1a1d24, 0.55));

    // =========================================================================
    // 6. SOFT VOLUMETRIC ATMOSPHERIC STUDIO MIST
    // =========================================================================
    const mistTex = createRadialGlowTexture('rgba(200,170,165,0.16)', 'rgba(255,65,30,0.06)');
    const mistPlanes = [];
    const mistConfigs = [
      { x: -3.2, y: 0.75, z: -2.8, s: 5.5, speed: 0.00028 },
      { x: 3.1, y: 0.85, z: -2.9, s: 5.8, speed: -0.00024 },
      { x: 0.0, y: 1.5, z: -3.9, s: 6.4, speed: 0.00018 },
      { x: -2.1, y: 0.35, z: -1.6, s: 4.2, speed: 0.00032 },
      { x: 2.2, y: 0.38, z: -1.7, s: 4.4, speed: -0.00026 }
    ];

    mistConfigs.forEach((cfg) => {
      const mMat = new THREE.MeshBasicMaterial({
        map: mistTex,
        transparent: true,
        opacity: isMobile ? 0.45 : 0.65,
        depthWrite: false,
        blending: THREE.NormalBlending
      });
      const mPlane = new THREE.Mesh(new THREE.PlaneGeometry(cfg.s, cfg.s * 0.55), mMat);
      mPlane.position.set(cfg.x, cfg.y, cfg.z);
      mPlane.userData = { baseX: cfg.x, speed: cfg.speed };
      studioGroup.add(mPlane);
      mistPlanes.push(mPlane);
    });

    // =========================================================================
    // 7. LOAD 3D VEHICLE MODEL (/assets/karusel-car.glb)
    // =========================================================================
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('/draco/');

    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    const applyLuxuryCoupesMaterials = (model) => {
      // Reusable PBR materials crafted to match the glossy black coupe + red calipers reference
      const bodyPaintMat = new THREE.MeshPhysicalMaterial({
        color: 0x050608,
        metalness: 0.88,
        roughness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        envMapIntensity: 2.5
      });

      const blackAlloyRimMat = new THREE.MeshStandardMaterial({
        color: 0x0e1014,
        metalness: 0.94,
        roughness: 0.18,
        envMapIntensity: 2.3
      });

      const tireRubberMat = new THREE.MeshStandardMaterial({
        color: 0x0c0c0e,
        metalness: 0.08,
        roughness: 0.82
      });

      const redCaliperMat = new THREE.MeshStandardMaterial({
        color: 0xff160a,
        emissive: 0xcc1004,
        emissiveIntensity: 1.2,
        metalness: 0.45,
        roughness: 0.2
      });

      const steelRotorMat = new THREE.MeshStandardMaterial({
        color: 0x454952,
        metalness: 0.9,
        roughness: 0.34,
        envMapIntensity: 1.5
      });

      const stealthInteriorMat = new THREE.MeshStandardMaterial({
        color: 0x0e0f12,
        metalness: 0.12,
        roughness: 0.78
      });

      const crimsonStitchMat = new THREE.MeshStandardMaterial({
        color: 0x3b0908,
        metalness: 0.18,
        roughness: 0.65
      });

      const carbonTrimMat = new THREE.MeshPhysicalMaterial({
        color: 0x111318,
        metalness: 0.6,
        roughness: 0.24,
        clearcoat: 0.85,
        clearcoatRoughness: 0.12,
        envMapIntensity: 1.8
      });

      const smokedGlassMat = new THREE.MeshPhysicalMaterial({
        color: 0x040507,
        metalness: 0.22,
        roughness: 0.04,
        clearcoat: 1.0,
        transparent: true,
        opacity: 0.86,
        envMapIntensity: 2.4
      });

      const tailLightRedMat = new THREE.MeshStandardMaterial({
        color: 0xff1c0c,
        emissive: 0xff1c0a,
        emissiveIntensity: 4.2,
        roughness: 0.12
      });

      const headLightWhiteMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xfff0e6,
        emissiveIntensity: 2.4,
        roughness: 0.1
      });

      model.traverse((child) => {
        if (!child.isMesh) return;
        child.castShadow = true;
        child.receiveShadow = true;

        const meshName = (child.name || '').toLowerCase();
        const matName = (child.material?.name || '').toLowerCase();

        // 1. Glossy Obsidian Bodywork
        if (matName.includes('body_color') || meshName === 'body' || meshName.includes('carrosserie')) {
          child.material = bodyPaintMat;
        }
        // 2. Racing Red Brake Calipers ONLY (singular 'brake' is the disc rotor!)
        else if (meshName === 'brakes' || meshName.includes('caliper') || meshName.includes('pinze')) {
          child.material = redCaliperMat;
        }
        // 3. Brushed Steel Brake Disc Rotors
        else if (meshName === 'brake') {
          child.material = steelRotorMat;
        }
        // 4. Multi-spoke Gloss/Satin Black Alloy Rims & Wheel Centers (zero yellow!)
        else if (
          meshName.startsWith('rim') ||
          meshName === 'wheel' ||
          meshName === 'centre' ||
          meshName === 'nuts' ||
          matName.includes('ferrari_yellow') ||
          meshName.includes('yellow')
        ) {
          child.material = blackAlloyRimMat;
        }
        // 5. Tires
        else if (meshName.includes('tire') || matName.includes('tire')) {
          child.material = tireRubberMat;
        }
        // 6. Glowing Red LED Taillights
        else if (
          matName.includes('taillight') ||
          meshName === 'lights_red' ||
          meshName === 'steering_red_lights'
        ) {
          child.material = tailLightRedMat;
        }
        // 7. Crisp Headlights / LEDs
        else if (meshName === 'leds' || matName.includes('projector') || matName.includes('turn_signal')) {
          child.material = headLightWhiteMat;
        }
        // 8. Smoked Stealth Glass
        else if (meshName.includes('glass') || matName.includes('glass')) {
          child.material = smokedGlassMat;
        }
        // 9. Dark Carbon Fiber / Grilles / Chrome / Trim
        else if (
          matName.includes('carbon') ||
          meshName.includes('carbon') ||
          meshName.includes('grill') ||
          meshName.includes('trim') ||
          meshName === 'metal' ||
          matName.includes('metal')
        ) {
          child.material = carbonTrimMat;
        }
        // 10. Stealth Charcoal Interior (replaces light grey seats & blue patches)
        else if (
          matName.includes('interior') ||
          matName.includes('leather') ||
          matName.includes('carpet') ||
          matName.includes('plastic') ||
          matName.includes('blue') ||
          meshName.includes('interior') ||
          meshName.includes('leather') ||
          meshName.includes('carpet') ||
          meshName.includes('steering') ||
          meshName === 'blue'
        ) {
          child.material = matName.includes('leather_red') ? crimsonStitchMat : stealthInteriorMat;
        }
      });
    };

    const mountModel = (gltf) => {
      const model = gltf.scene;
      applyLuxuryCoupesMaterials(model);

      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());

      const targetLength = 4.15;
      const maxDim = Math.max(size.x, size.z);
      const scale = targetLength / maxDim;
      model.scale.set(scale, scale, scale);

      // Center precisely on turntable with tires flush on platform surface y = 0
      model.position.x = -center.x * scale;
      model.position.y = -box.min.y * scale + 0.008;
      model.position.z = -center.z * scale;

      carGroup.add(model);
      setModelLoading(false);
    };

    gltfLoader.load(
      '/assets/karusel-car.glb',
      mountModel,
      (xhr) => {
        if (xhr.total > 0) {
          setLoadingProgress(Math.round((xhr.loaded / xhr.total) * 100));
        }
      },
      () => {
        setWebglError(true);
        setModelLoading(false);
      }
    );

    threeRefs.current = {
      scene,
      camera,
      renderer,
      carGroup,
      envRT,
      ledMaterials,
      mistPlanes,
      animationFrameId: null,
      targetRotationY: initialOffset,
      currentRotationY: initialOffset,
      initialOffset,
      isVisible: true
    };

    // RENDER LOOP (Paused automatically when out of viewport)
    const clock = new THREE.Clock();
    const animate = () => {
      const state = threeRefs.current;
      if (!state.renderer) return;

      if (state.isVisible) {
        const t = clock.getElapsedTime();

        // Direct smooth interpolation toward exact scroll-controlled target angle (ZERO autoplay)
        state.currentRotationY += (state.targetRotationY - state.currentRotationY) * 0.12;
        if (state.carGroup) {
          state.carGroup.rotation.y = state.currentRotationY;
        }

        // Subtle studio LED breathing pulse (~5%)
        const pulse = 1 + Math.sin(t * 1.4) * 0.05;
        state.ledMaterials.forEach((mat) => {
          mat.emissiveIntensity = 4.6 * pulse;
        });

        // Subtle drifting studio mist
        state.mistPlanes.forEach((plane, idx) => {
          plane.position.x = plane.userData.baseX + Math.sin(t * 0.35 + idx) * 0.4;
        });

        state.renderer.render(state.scene, state.camera);
      }

      state.animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    // RESPONSIVE RESIZE HANDLER + RESIZEOBSERVER (Works live on browser resize & phone rotation!)
    let refreshTimer = null;
    const handleResize = () => {
      if (!sectionRef.current || !threeRefs.current.renderer) return;
      const w = sectionRef.current.clientWidth || window.innerWidth;
      const h = sectionRef.current.clientHeight || window.innerHeight;
      if (w === 0 || h === 0) return;

      const mobile = w < 768;
      threeRefs.current.renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));
      threeRefs.current.renderer.setSize(w, h, false);
      updateCameraForSize(w, h);

      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    if (sectionRef.current) resizeObserver.observe(sectionRef.current);
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    // VIEWPORT VISIBILITY OBSERVER (Performance Optimization)
    const observer = new IntersectionObserver(
      ([entry]) => {
        threeRefs.current.isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      clearTimeout(refreshTimer);
      resizeObserver.disconnect();
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      if (threeRefs.current.animationFrameId) {
        cancelAnimationFrame(threeRefs.current.animationFrameId);
      }
      envRT.dispose();
      wallDiffuseTex.dispose();
      wallRoughTex.dispose();
      floorDiffuseTex.dispose();
      floorRoughTex.dispose();
      floorGlowTex.dispose();
      contactShadowTex.dispose();
      mistTex.dispose();
      dracoLoader.dispose();
      renderer.dispose();
    };
  }, []);

  // 2. GSAP SCROLLTRIGGER — RESPONSIVE PINNED 360° SCRUB ROTATION (Desktop 380%, Mobile 240%)
  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return;

    const mm = gsap.matchMedia();

    const createScrollPin = (scrollDistance, scrubVal) => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: scrollDistance,
        pin: true,
        scrub: scrubVal,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress; // 0.0 -> 1.0
          setScrollProgress(p);

          // Exact 360° mapping: 0% = 0°, 25% = 90°, 50% = 180°, 75% = 270°, 100% = 360°
          const initialOffset = threeRefs.current.initialOffset;
          threeRefs.current.targetRotationY = initialOffset + p * Math.PI * 2;

          setCurrentDegrees(Math.round(p * 360));

          const chIdx = Math.min(CHAPTERS.length - 1, Math.floor(p * CHAPTERS.length));
          setActiveChapterIndex(chIdx);
        }
      });
    };

    mm.add('(min-width: 768px)', () => {
      createScrollPin('+=380%', 0.65);
    });

    mm.add('(max-width: 767px)', () => {
      createScrollPin('+=240%', 0.5);
    });

    return () => mm.revert();
  }, [reducedMotion]);

  // Manual angle jump helper for reduced-motion accessibility
  const setManualAngle = (deg) => {
    const p = deg / 360;
    setScrollProgress(p);
    setCurrentDegrees(deg);
    const chIdx = Math.min(CHAPTERS.length - 1, Math.floor(p * CHAPTERS.length));
    setActiveChapterIndex(chIdx);
    threeRefs.current.targetRotationY = threeRefs.current.initialOffset + p * Math.PI * 2;
  };

  const activeChapter = CHAPTERS[activeChapterIndex] || CHAPTERS[0];
  const ChapterIcon = activeChapter.icon;

  return (
    <section
      id="showcase-360"
      ref={sectionRef}
      className="relative w-full h-[100svh] bg-[#060709] overflow-hidden select-none border-t border-white/10"
    >
      {/* 3D WebGL Studio Viewport (or Static Reference Fallback if WebGL unavailable) */}
      <div className="absolute inset-0 w-full h-full">
        {webglError ? (
          <img
            src="/assets/showcase-reference.jpg"
            alt="Karusel 360° Luxury Automotive Studio"
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <canvas ref={canvasRef} className="w-full h-full block" />
        )}

        {/* Loading Overlay */}
        {modelLoading && !webglError && (
          <div className="absolute inset-0 bg-[#060709]/92 backdrop-blur-md flex flex-col items-center justify-center z-40">
            <div className="w-14 h-14 rounded-full border-2 border-white/15 border-t-[#ff2a1a] animate-spin mb-4" />
            <div className="font-heading font-bold text-xs uppercase tracking-[0.25em] text-white">
              INITIALIZARE STUDIO 360°
            </div>
            <div className="text-xs text-[#ff2a1a] mt-1.5 font-semibold">
              {loadingProgress}%
            </div>
          </div>
        )}
      </div>

      {/* Subtle Edge Vignettes (Leaves Central Car & Studio Lights Completely Clear) */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#050608]/80 to-transparent pointer-events-none z-10" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#050608]/90 via-[#050608]/35 to-transparent pointer-events-none z-10" />

      {/* MINIMALIST HUD OVERLAY (Clean & Uncluttered — Vehicle Remains the Hero) */}
      <div className="relative z-20 w-full h-full max-w-7xl mx-auto px-4 sm:px-8 flex flex-col justify-between pt-20 sm:pt-24 pb-6 sm:pb-8 pointer-events-none">
        {/* TOP ROW: Compact Section Eyebrow + Live Degree Telemetry */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-[#ff2a1a]/15 border border-[#ff2a1a]/40 text-[9px] sm:text-[10px] font-bold text-[#ff2a1a] uppercase tracking-[0.16em] sm:tracking-[0.22em] backdrop-blur-md mb-1.5 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff2a1a] animate-pulse shrink-0" />
              <span>360° SHOWCASE</span>
            </div>
            <h2 className="font-heading font-extrabold text-base sm:text-2xl text-white uppercase tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
              KARUSEL STUDIO EXPERIENCE
            </h2>
          </div>

          {/* Degree Gauge */}
          <div className="flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-black/55 border border-white/15 backdrop-blur-md shadow-lg shrink-0">
            <Compass className="w-4 h-4 text-[#ff2a1a]" />
            <span className="font-heading font-extrabold text-sm sm:text-base text-white tracking-wider tabular-nums">
              {currentDegrees.toString().padStart(3, '0')}°
            </span>
            <span className="text-[10px] uppercase tracking-widest text-zinc-400 hidden sm:inline">
              / 360°
            </span>
          </div>
        </div>

        {/* BOTTOM ROW: Synchronized Chapter Info + Progress Bar + CTA */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          {/* Synchronized Chapter Text (Minimal, Clean Transition) */}
          <div className="max-w-md pointer-events-auto">
            <div
              key={activeChapter.id}
              className="transition-all duration-500 ease-out"
            >
              <div className="inline-flex items-center gap-2 text-[11px] font-bold text-[#ff2a1a] uppercase tracking-[0.2em] mb-1.5 drop-shadow">
                <ChapterIcon className="w-3.5 h-3.5 text-[#ff2a1a]" />
                <span>
                  {activeChapter.chapterNum} – {activeChapter.label}
                </span>
              </div>
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white uppercase tracking-tight leading-tight drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)]">
                {activeChapter.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 mt-1.5 leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                {activeChapter.desc}
              </p>
            </div>
          </div>

          {/* Center-Right: Progress Bar & Scroll Cue (or Reduced Motion Angle Controls) */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pointer-events-auto">
            {reducedMotion ? (
              <div className="flex items-center gap-1.5 p-1 rounded-full bg-black/65 border border-white/15 backdrop-blur-md">
                {[0, 90, 180, 270].map((deg) => (
                  <button
                    key={deg}
                    onClick={() => setManualAngle(deg)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                      currentDegrees === deg
                        ? 'bg-[#e5191f] text-white'
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    {deg}°
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-start sm:items-end gap-2">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                  <RotateCcw className="w-3 h-3 text-[#ff2a1a]" />
                  <span>SCROLL TO ROTATE 360°</span>
                </div>
                {/* 5-Chapter Progress Indicator */}
                <div className="flex items-center gap-1.5">
                  {CHAPTERS.map((ch, idx) => (
                    <div
                      key={ch.id}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        idx === activeChapterIndex
                          ? 'w-10 bg-[#ff2a1a] shadow-[0_0_10px_#ff2a1a]'
                          : idx < activeChapterIndex
                          ? 'w-5 bg-[#ff2a1a]/50'
                          : 'w-5 bg-white/20'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-[11px] font-bold text-zinc-300 tabular-nums">
                    {Math.round(scrollProgress * 100)}%
                  </span>
                </div>
              </div>
            )}

            <button
              onClick={onOpenBooking}
              className="px-6 py-2.5 rounded-full bg-[#e5191f] hover:bg-[#ff2a1a] text-white font-heading font-bold text-xs uppercase tracking-wider shadow-[0_0_22px_rgba(229,25,31,0.5)] hover:shadow-[0_0_30px_rgba(255,42,26,0.75)] transition-all flex items-center gap-1.5 shrink-0"
            >
              <span>BOOK NOW</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
