"use client";

import { useState, useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { 
  User, 
  Cpu, 
  FolderGit2, 
  Briefcase, 
  Mail, 
  ArrowLeft, 
  ExternalLink, 
  ChevronRight, 
  Download, 
  Compass, 
  Sun as SunIcon, 
  Send,
  Sparkles,
  MapPin,
  Code2,
  Terminal,
  Database,
  Info,
  Maximize2
} from "lucide-react";

// Inline Custom SVGs for stability
const Github = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Globe = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

export default function Home() {
  const [activeSection, setActiveSection] = useState("home"); // "home", "about", "skills", "projects", "experience", "contact"
  const [starsReady, setStarsReady] = useState(false);
  const containerRef = useRef(null);
  const activeSectionRef = useRef("home");

  // Keep ref in sync for ThreeJS loop
  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  // Set up stars on mount
  useEffect(() => {
    setStarsReady(true);
  }, []);

  // Portfolio Data
  const developerName = "HM Rahim";
  const developerTitle = "Full Stack Engineer & Creative Developer";
  
  const projects = [
    {
      title: "Nebula Dashboard",
      description: "A futuristic cloud resource management system with real-time data visualization and cluster optimization monitoring.",
      tech: ["Next.js", "React 19", "Tailwind CSS", "Recharts", "Node.js"],
      github: "https://github.com",
      live: "https://vercel.com",
      colorClass: "from-blue-500 to-indigo-600"
    },
    {
      title: "Quantum Compiler",
      description: "An interactive, web-based compiler interface designed to simulate quantum circuit assembly and run debug metrics.",
      tech: ["TypeScript", "WebAssembly", "React", "Tailwind CSS", "Vite"],
      github: "https://github.com",
      live: "https://vercel.com",
      colorClass: "from-purple-500 to-pink-600"
    },
    {
      title: "Nova Commerce",
      description: "E-commerce platform with 3D product configurations, headless checkout capabilities, and dynamic microservice inventory sync.",
      tech: ["Next.js", "GraphQL", "Stripe", "PostgreSQL", "Prisma"],
      github: "https://github.com",
      live: "https://vercel.com",
      colorClass: "from-emerald-500 to-teal-600"
    }
  ];

  const skills = {
    frontend: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 98 },
      { name: "Three.js / WebGL", level: 75 }
    ],
    backend: [
      { name: "Node.js / Express", level: 88 },
      { name: "Python / FastAPI", level: 82 },
      { name: "GraphQL / REST APIs", level: 90 },
      { name: "Go (Golang)", level: 70 }
    ],
    database: [
      { name: "PostgreSQL / MySQL", level: 85 },
      { name: "MongoDB / Redis", level: 80 },
      { name: "Docker / Kubernetes", level: 75 },
      { name: "AWS / Google Cloud", level: 80 }
    ]
  };

  const experience = [
    {
      role: "Lead Full Stack Developer",
      company: "Stellar Tech Solutions",
      duration: "2024 - Present",
      description: "Architected high-performance Next.js enterprise micro-frontends, reducing load times by 40%. Managed a team of 6 engineers to deliver cloud-native web systems."
    },
    {
      role: "Senior Software Engineer",
      company: "Orion Systems",
      duration: "2022 - 2024",
      description: "Developed and optimized backend server pipelines in Node.js and FastAPI. Integrated complex secure gateway auth APIs and scalable Redis cache layers."
    },
    {
      role: "Software Developer",
      company: "Nebula Code Labs",
      duration: "2020 - 2022",
      description: "Built responsive frontend UI components and modular dashboard panels. Developed internal toolkits and testing suites with Cypress."
    }
  ];

  // Planets configuration
  const planetsConfig = [
    {
      id: "about",
      name: "Mercury",
      radius: 18,
      speed: 0.04,
      color: 0x888899,
      size: 1.2,
      description: "Inner rocky planet representing my core background, personality, and developer journey.",
      icon: User
    },
    {
      id: "skills",
      name: "Venus",
      radius: 26,
      speed: 0.025,
      color: 0xe3bb76,
      size: 1.8,
      description: "Hot, glowing atmosphere containing my specialized web tech stack and methodologies.",
      icon: Cpu
    },
    {
      id: "projects",
      name: "Earth",
      radius: 36,
      speed: 0.015,
      color: 0x2277ff,
      size: 2.2,
      description: "Vibrant life-harboring zone displaying my actual coding creations and active live projects.",
      icon: FolderGit2,
      hasMoon: true
    },
    {
      id: "experience",
      name: "Mars",
      radius: 46,
      speed: 0.01,
      color: 0xc1440e,
      size: 1.6,
      description: "The rusty, iron-rich planet mapping the timeline and achievements of my career milestones.",
      icon: Briefcase
    },
    {
      id: "contact",
      name: "Jupiter",
      radius: 58,
      speed: 0.007,
      color: 0xd4a373,
      size: 3.5,
      description: "The massive gas giant where you can establish a communication link and send a transmission.",
      icon: Mail,
      hasRings: true
    }
  ];

  const activePlanetDetails = planetsConfig.find(p => p.id === activeSection);

  // Initialize ThreeJS Scene
  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // 1. Scene setup
    const scene = new THREE.Scene();

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 1000);
    // Cinematic intro: start very close zoomed on the Sun, pull back to overview
    const introCameraStart = new THREE.Vector3(8, 12, 18);
    const defaultCameraPos  = new THREE.Vector3(-20, 55, 100);
    camera.position.copy(introCameraStart);
    camera.lookAt(0, 0, 0);

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // 4. Controls setup
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxDistance = 180;
    controls.minDistance = 8;
    controls.enablePan = true;
    controls.enableZoom = true;
    controls.zoomSpeed = 1.2;

    // 5. Ambient & Point Lighting (High-fidelity contrast day/night cycle)
    const ambientLight = new THREE.AmbientLight(0x0f0f18, 0.45); // Low ambient light for realistic space shadows
    scene.add(ambientLight);

    const sunLight = new THREE.PointLight(0xfff3d6, 12.0, 350, 0.6); // Intense sunlight source
    scene.add(sunLight);

    // 6. Stars System (Double layer for 3D parallax depth)
    const createStarTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext("2d");
      
      const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
      gradient.addColorStop(0.2, "rgba(255, 255, 255, 0.8)");
      gradient.addColorStop(0.5, "rgba(255, 255, 255, 0.2)");
      gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 16, 16);
      
      return new THREE.CanvasTexture(canvas);
    };

    const starTexture = createStarTexture();

    // Layer 1: Distant dense background stars
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 3000;
    const starPositions = new Float32Array(starsCount * 3);
    for (let i = 0; i < starsCount * 3; i++) {
      starPositions[i] = (Math.random() - 0.5) * 380;
    }
    starsGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starsMaterial = new THREE.PointsMaterial({
      color: 0xccccff,
      size: 0.35,
      transparent: true,
      opacity: 0.5,
      sizeAttenuation: true
    });
    const starPoints1 = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(starPoints1);

    // Layer 2: Near glowing round stars
    const starsGeometry2 = new THREE.BufferGeometry();
    const starsCount2 = 600;
    const starPositions2 = new Float32Array(starsCount2 * 3);
    for (let i = 0; i < starsCount2 * 3; i++) {
      starPositions2[i] = (Math.random() - 0.5) * 320;
    }
    starsGeometry2.setAttribute("position", new THREE.BufferAttribute(starPositions2, 3));
    const starsMaterial2 = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 1.2,
      transparent: true,
      opacity: 0.9,
      map: starTexture,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true
    });
    const starPoints2 = new THREE.Points(starsGeometry2, starsMaterial2);
    scene.add(starPoints2);

    // 7. Sun Model — Volumetric layered 3D Sun
    //    Step 1: Build animated plasma surface canvas texture
    const sunCanvas = document.createElement("canvas");
    sunCanvas.width = 256;
    sunCanvas.height = 256;
    const sunCtx = sunCanvas.getContext("2d");
    const sunTexture = new THREE.CanvasTexture(sunCanvas);

    const drawSunTexture = (t) => {
      // Base hot plasma radial gradient
      const cx = 128, cy = 128;
      const base = sunCtx.createRadialGradient(cx, cy, 0, cx, cy, 128);
      base.addColorStop(0,    "#fff9e0"); // white-hot core
      base.addColorStop(0.2,  "#fff200"); // bright yellow
      base.addColorStop(0.5,  "#ff9900"); // orange mid
      base.addColorStop(0.78, "#ff4400"); // deep red-orange outer
      base.addColorStop(1,    "#cc1100"); // deep red edge (no black)
      sunCtx.fillStyle = base;
      sunCtx.fillRect(0, 0, 256, 256);

      // Animated turbulent plasma cells (Voronoi-like noise simulation)
      for (let i = 0; i < 28; i++) {
        const angle  = (i / 28) * Math.PI * 2 + t * (i % 2 === 0 ? 0.3 : -0.2);
        const dist   = 30 + Math.sin(t * 1.5 + i * 0.7) * 22 + Math.cos(t * 0.8 + i) * 14;
        const px = cx + Math.cos(angle) * dist;
        const py = cy + Math.sin(angle) * dist;
        const r  = 8 + Math.sin(t * 2 + i) * 5;
        const cellGrad = sunCtx.createRadialGradient(px, py, 0, px, py, r);
        const bright = 0.55 + 0.45 * Math.sin(t * 3 + i * 1.3);
        cellGrad.addColorStop(0,   `rgba(255,255,${Math.floor(bright*180)},0.55)`);
        cellGrad.addColorStop(0.5, `rgba(255,${Math.floor(bright*150)},0,0.25)`);
        cellGrad.addColorStop(1,   "rgba(0,0,0,0)");
        sunCtx.fillStyle = cellGrad;
        sunCtx.fillRect(0, 0, 256, 256);
      }

      // Bright pole highlight
      const pole = sunCtx.createRadialGradient(cx, cy - 38, 0, cx, cy, 90);
      pole.addColorStop(0,   "rgba(255,255,240,0.28)");
      pole.addColorStop(1,   "rgba(0,0,0,0)");
      sunCtx.fillStyle = pole;
      sunCtx.fillRect(0, 0, 256, 256);

      sunTexture.needsUpdate = true;
    };

    // Core Sun sphere with animated texture
    const sunGeom = new THREE.SphereGeometry(5.2, 64, 64);
    const sunMat  = new THREE.MeshStandardMaterial({
      map:          sunTexture,
      emissiveMap:  sunTexture,
      emissive:     new THREE.Color(1, 0.6, 0.05),
      emissiveIntensity: 1.8,
      roughness:    0.85,
      metalness:    0.0,
    });
    const sunMesh = new THREE.Mesh(sunGeom, sunMat);
    sunMesh.renderOrder = 0;
    scene.add(sunMesh);

    // Glow layer 1 — inner bright orange halo
    const sunGlowGeom1 = new THREE.SphereGeometry(5.65, 32, 32);
    const sunGlowMat1  = new THREE.MeshBasicMaterial({
      color: 0xff7700,
      transparent: true,
      opacity: 0.28,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const sunGlow1 = new THREE.Mesh(sunGlowGeom1, sunGlowMat1);
    scene.add(sunGlow1);

    // Glow layer 2 — mid corona yellow
    const sunGlowGeom2 = new THREE.SphereGeometry(6.6, 32, 32);
    const sunGlowMat2  = new THREE.MeshBasicMaterial({
      color: 0xffaa00,
      transparent: true,
      opacity: 0.15,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const sunGlow2 = new THREE.Mesh(sunGlowGeom2, sunGlowMat2);
    scene.add(sunGlow2);

    // Glow layer 3 — outer red flare
    const sunGlowGeom3 = new THREE.SphereGeometry(8.2, 32, 32);
    const sunGlowMat3  = new THREE.MeshBasicMaterial({
      color: 0xff3300,
      transparent: true,
      opacity: 0.08,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const sunGlow3 = new THREE.Mesh(sunGlowGeom3, sunGlowMat3);
    scene.add(sunGlow3);

    // Glow layer 4 — wide faint diffuse halo
    const sunGlowGeom4 = new THREE.SphereGeometry(11.5, 32, 32);
    const sunGlowMat4  = new THREE.MeshBasicMaterial({
      color: 0xff6600,
      transparent: true,
      opacity: 0.035,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const sunGlow4 = new THREE.Mesh(sunGlowGeom4, sunGlowMat4);
    scene.add(sunGlow4);

    // 8. Planets Model setup
    const planetMeshes = [];
    const planetData = []; // Store angles and orbital properties

    planetsConfig.forEach((config) => {
      const planetGroup = new THREE.Group();
      
      // Orbit Ring (Visual Line)
      const orbitGeom = new THREE.BufferGeometry();
      const points = [];
      const segments = 128;
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        points.push(new THREE.Vector3(Math.cos(theta) * config.radius, 0, Math.sin(theta) * config.radius));
      }
      orbitGeom.setFromPoints(points);
      const orbitMaterial = new THREE.LineBasicMaterial({ 
        color: 0xffffff, 
        transparent: true, 
        opacity: 0.08 
      });
      const orbitLine = new THREE.Line(orbitGeom, orbitMaterial);
      scene.add(orbitLine);

      // Planet Sphere Mesh
      const sphereGeom = new THREE.SphereGeometry(config.size, 32, 32);
      const sphereMat = new THREE.MeshStandardMaterial({
        color: config.color,
        roughness: config.id === "projects" ? 0.35 : config.id === "skills" ? 0.9 : config.id === "about" ? 0.85 : 0.6,
        metalness: config.id === "projects" ? 0.1 : 0.05,
        bumpScale: 0.05
      });
      const planetMesh = new THREE.Mesh(sphereGeom, sphereMat);
      planetGroup.add(planetMesh);

      // Unique additions per planet
      let cloudsMesh = null;
      if (config.id === "projects") {
        // Earth clouds
        const cloudsGeom = new THREE.SphereGeometry(config.size + 0.06, 32, 32);
        const cloudsMat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.35,
          blending: THREE.NormalBlending
        });
        cloudsMesh = new THREE.Mesh(cloudsGeom, cloudsMat);
        planetGroup.add(cloudsMesh);

        // Earth atmospheric glow
        const earthAtmosGeom = new THREE.SphereGeometry(config.size + 0.15, 32, 32);
        const earthAtmosMat = new THREE.MeshBasicMaterial({
          color: 0x00bbff,
          transparent: true,
          opacity: 0.16,
          blending: THREE.AdditiveBlending,
          side: THREE.BackSide
        });
        const earthAtmosMesh = new THREE.Mesh(earthAtmosGeom, earthAtmosMat);
        planetGroup.add(earthAtmosMesh);
      }

      if (config.id === "skills") {
        // Venus atmospheric glow
        const venusAtmosGeom = new THREE.SphereGeometry(config.size + 0.12, 32, 32);
        const venusAtmosMat = new THREE.MeshBasicMaterial({
          color: 0xffaa44,
          transparent: true,
          opacity: 0.14,
          blending: THREE.AdditiveBlending,
          side: THREE.BackSide
        });
        const venusAtmosMesh = new THREE.Mesh(venusAtmosGeom, venusAtmosMat);
        planetGroup.add(venusAtmosMesh);
      }

      // Jupiter rings
      if (config.hasRings) {
        const ringGeom = new THREE.RingGeometry(config.size * 1.4, config.size * 2.2, 64);
        // Rotate ring to lie flat
        ringGeom.rotateX(Math.PI / 2);
        const ringMat = new THREE.MeshStandardMaterial({
          color: 0xaa8866,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.4,
          roughness: 0.8
        });
        const ringMesh = new THREE.Mesh(ringGeom, ringMat);
        planetGroup.add(ringMesh);
      }

      // Earth moon
      let moonGroup = null;
      if (config.hasMoon) {
        moonGroup = new THREE.Group();
        const moonGeom = new THREE.SphereGeometry(0.35, 16, 16);
        const moonMat = new THREE.MeshStandardMaterial({ color: 0xaaaaaa, roughness: 0.9 });
        const moonMesh = new THREE.Mesh(moonGeom, moonMat);
        moonMesh.position.set(config.size * 1.8, 0, 0);
        moonGroup.add(moonMesh);
        planetGroup.add(moonGroup);
      }

      scene.add(planetGroup);
      
      // Store reference
      planetMeshes.push({
        id: config.id,
        group: planetGroup,
        mesh: planetMesh,
        clouds: cloudsMesh,
        moon: moonGroup,
        radius: config.radius,
        size: config.size
      });

      planetData.push({
        id: config.id,
        angle: Math.random() * Math.PI * 2,
        speed: config.speed
      });
    });

    // 10a. Asteroid Belt (between Mars r=46 and Jupiter r=58)
    const asteroidBeltGroup = new THREE.Group();
    const asteroidCount = 280;
    for (let i = 0; i < asteroidCount; i++) {
      const angle   = Math.random() * Math.PI * 2;
      const beltRadius = 50 + (Math.random() - 0.5) * 5.5;       // between 47.25 and 52.75
      const yOff   = (Math.random() - 0.5) * 1.8;               // slight vertical scatter
      const size   = 0.06 + Math.random() * 0.22;
      const astGeom = new THREE.IcosahedronGeometry(size, 0);     // jagged rock shape
      const astMat  = new THREE.MeshStandardMaterial({
        color: new THREE.Color(
          0.28 + Math.random() * 0.12,
          0.24 + Math.random() * 0.10,
          0.20 + Math.random() * 0.08
        ),
        roughness: 0.95,
        metalness: 0.05
      });
      const astMesh = new THREE.Mesh(astGeom, astMat);
      astMesh.position.set(
        Math.cos(angle) * beltRadius,
        yOff,
        Math.sin(angle) * beltRadius
      );
      // Random tilt so each rock looks tumbled
      astMesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      asteroidBeltGroup.add(astMesh);
    }
    scene.add(asteroidBeltGroup);

    // 9. Raycasting for Mouse Interactivity
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onCanvasClick = (event) => {
      // Calculate mouse position in normalized device coordinates
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);

      // Check intersections with all planet meshes
      const meshesToIntersect = planetMeshes.map(pm => pm.mesh);
      const intersects = raycaster.intersectObjects(meshesToIntersect);

      if (intersects.length > 0) {
        const clickedMesh = intersects[0].object;
        const matchedPlanet = planetMeshes.find(pm => pm.mesh === clickedMesh);
        if (matchedPlanet) {
          handlePlanetSelect(matchedPlanet.id);
        }
      } else {
        // Also support clicking the Sun to reset to home
        const sunIntersects = raycaster.intersectObject(sunMesh);
        if (sunIntersects.length > 0) {
          handlePlanetSelect("home");
        }
      }
    };

    renderer.domElement.addEventListener("click", onCanvasClick);

    // Dynamic state changing trigger
    const handlePlanetSelect = (id) => {
      setActiveSection(id);
    };

    // Animation variables
    let animationFrameId = null;
    const targetTarget = new THREE.Vector3(0, 0, 0);
    const targetCamPos = new THREE.Vector3().copy(defaultCameraPos);
    let currentOrbitAngleOffset = 0;
    let isTransitioningCamera = false;
    let lastActiveId = "home";

    // Cinematic intro state
    let introProgress = 0;           // 0 → 1 over first ~3 seconds
    const INTRO_DURATION = 200;      // frames (~3.3s at 60fps)

    // 10. Core render loop
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Rotate Sun and animate plasma surface texture
      sunMesh.rotation.y += 0.0018;
      sunMesh.rotation.x += 0.0003;
      drawSunTexture(Date.now() * 0.0005);

      // Pulse all 4 corona glow layers at different frequencies
      const t0 = Date.now();
      sunGlow1.scale.setScalar(1 + Math.sin(t0 * 0.0012) * 0.030);
      sunGlow2.scale.setScalar(1 + Math.cos(t0 * 0.0008) * 0.040);
      sunGlow3.scale.setScalar(1 + Math.sin(t0 * 0.0005 + 1) * 0.055);
      sunGlow4.scale.setScalar(1 + Math.cos(t0 * 0.0003 + 2) * 0.07);

      // Rotate starfields slowly for parallax depth
      starPoints1.rotation.y += 0.00008;
      starPoints2.rotation.y -= 0.00012;
      starPoints2.rotation.x += 0.00005;

      // Slowly rotate asteroid belt
      asteroidBeltGroup.rotation.y += 0.00025;

      // === CINEMATIC INTRO ANIMATION ===
      if (introProgress < 1) {
        introProgress = Math.min(1, introProgress + (1 / INTRO_DURATION));
        // Smooth ease-out cubic curve
        const t = 1 - Math.pow(1 - introProgress, 3);
        camera.position.lerpVectors(introCameraStart, defaultCameraPos, t);
        controls.target.lerp(new THREE.Vector3(0, 0, 0), t * 0.15);
        controls.update();
        // Skip normal camera logic while intro is playing
        renderer.render(scene, camera);
        return;
      }

      const activeId = activeSectionRef.current;

      // If the section changed, trigger camera transition
      if (activeId !== lastActiveId) {
        isTransitioningCamera = true;
        lastActiveId = activeId;
      }

      // Update positions of planets
      planetMeshes.forEach((pm, index) => {
        const data = planetData[index];
        
        // If not focused or if we are back home, planets orbit normally
        if (activeId === "home") {
          data.angle += data.speed * 0.5; // Orbit speed multiplier
        } else {
          // Slow down or pause orbit for focused planet readability, keep others rotating slowly
          if (pm.id === activeId) {
            // Focus planet stays relatively stationary in rotation angle for click/view stability
          } else {
            data.angle += data.speed * 0.1;
          }
        }

        // Standard orbit positioning
        const x = Math.cos(data.angle) * pm.radius;
        const z = Math.sin(data.angle) * pm.radius;
        pm.group.position.set(x, 0, z);

        // Spin planet mesh around its own axis
        pm.mesh.rotation.y += 0.01;

        // Clouds spin
        if (pm.clouds) {
          pm.clouds.rotation.y += 0.014;
        }

        // Moon orbits planet
        if (pm.moon) {
          pm.moon.rotation.y += 0.03;
        }
      });

      // Calculate target lookAt and camera coordinates
      if (activeId === "home") {
        targetTarget.set(0, 0, 0);
        targetCamPos.set(0, 45, 85);
      } else {
        // Find focused planet
        const focusedPlanet = planetMeshes.find(pm => pm.id === activeId);
        if (focusedPlanet) {
          // Align camera lookAt target directly on the planet's coordinate
          const planetWorldPos = new THREE.Vector3();
          focusedPlanet.group.getWorldPosition(planetWorldPos);
          targetTarget.copy(planetWorldPos);

          // Position camera offset relative to the planet:
          // Slightly offset to the left (X-negative) and raised (Y-positive) to make space for the UI on the right
          const scaleOffset = focusedPlanet.size * 4.5;
          targetCamPos.set(
            planetWorldPos.x - scaleOffset * 0.8,
            planetWorldPos.y + scaleOffset * 0.7,
            planetWorldPos.z + scaleOffset * 1.5
          );
        }
      }

      // CAMERA INTERPOLATION (Smooth travel system)
      if (isTransitioningCamera) {
        controls.target.lerp(targetTarget, 0.06);
        camera.position.lerp(targetCamPos, 0.06);

        // Check if camera has arrived close to the destination
        if (camera.position.distanceTo(targetCamPos) < 0.6) {
          isTransitioningCamera = false;
        }
      } else {
        // If we are focused on a planet, keep the camera target locked onto it so rotation orbits the planet
        if (activeId !== "home") {
          controls.target.copy(targetTarget);
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // 11. Resize handling
    const onWindowResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", onWindowResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", onWindowResize);
      if (renderer.domElement && containerRef.current) {
        renderer.domElement.removeEventListener("click", onCanvasClick);
        containerRef.current.removeChild(renderer.domElement);
      }
      // Dispose materials/geometries
      starsGeometry.dispose();
      starsMaterial.dispose();
      starsGeometry2.dispose();
      starsMaterial2.dispose();
      starTexture.dispose();
      sunGeom.dispose();
      sunMat.dispose();
      sunTexture.dispose();
      sunGlowGeom1.dispose();
      sunGlowMat1.dispose();
      sunGlowGeom2.dispose();
      sunGlowMat2.dispose();
      sunGlowGeom3.dispose();
      sunGlowMat3.dispose();
      sunGlowGeom4.dispose();
      sunGlowMat4.dispose();
    };
  }, []);

  return (
    <main className="relative min-h-screen bg-[#020206] text-zinc-100 overflow-hidden flex flex-col font-sans select-none">
      
      {/* 3D WebGL Canvas Container */}
      <div 
        ref={containerRef} 
        className="absolute inset-0 z-0 cursor-grab active:cursor-grabbing w-full h-full"
      />

      {/* Floating Header Navbar */}
      <header className="fixed top-0 left-0 right-0 z-40 px-4 py-4 md:py-6 flex justify-center">
        <nav className="glass-panel px-6 py-3 rounded-full flex items-center gap-2 md:gap-6 max-w-4xl shadow-lg border border-white/10 backdrop-blur-xl">
          <button 
            onClick={() => setActiveSection("home")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs md:text-sm font-medium tracking-wide uppercase transition-all duration-300 ${
              activeSection === "home" 
                ? "bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.2)]" 
                : "text-zinc-400 hover:text-zinc-100 hover:bg-white/5 border border-transparent"
            }`}
          >
            <SunIcon className={`w-3.5 h-3.5 ${activeSection === "home" ? "animate-spin" : ""}`} style={{ animationDuration: '20s' }} />
            Solar System
          </button>
          
          <div className="h-4 w-px bg-white/10" />

          {planetsConfig.map((p) => {
            const Icon = p.icon;
            const isActive = activeSection === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setActiveSection(p.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs md:text-sm font-medium transition-all duration-300 ${
                  isActive 
                    ? "bg-white/10 text-white border border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.1)]" 
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-white/5 border border-transparent"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{p.name}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* Floating HUD Instructions on Home Screen */}
      <div 
        className={`absolute top-24 left-6 z-20 pointer-events-none transition-all duration-700 ${
          activeSection === "home" ? "opacity-75 translate-x-0" : "opacity-0 -translate-x-10"
        } hidden md:block`}
      >
        <div className="glass-panel p-4 rounded-xl border border-white/5 space-y-1.5 text-xs font-mono text-zinc-400 max-w-xs">
          <div className="flex items-center gap-2 text-amber-400 font-bold uppercase text-[10px]">
            <Compass className="w-3.5 h-3.5" />
            Navigation HUD
          </div>
          <p>• Drag mouse to rotate 360°</p>
          <p>• Scroll wheel to zoom in / out</p>
          <p>• Click any planet sphere to inspect</p>
        </div>
      </div>

      {/* Main HTML Overlay Content Viewport */}
      <div className="relative flex-1 flex items-center justify-end z-10 p-4 md:p-8 pt-24 md:pt-28 pointer-events-none">
        
        {/* Right Glass Panel overlay (Visible when a planet is active) */}
        <div 
          className={`w-full max-w-lg transition-all duration-700 ease-out pointer-events-auto ${
            activeSection !== "home" 
              ? "opacity-100 translate-x-0" 
              : "opacity-0 translate-x-20 pointer-events-none absolute"
          }`}
        >
          <div className="glass-panel p-6 md:p-8 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden flex flex-col min-h-[480px]">
            {/* Sci-fi layout accents */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-amber-500/40" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-amber-500/40" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-amber-500/40" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-amber-500/40" />

            {/* Back button inside content panel */}
            <button 
              onClick={() => setActiveSection("home")}
              className="self-start flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-zinc-400 hover:text-zinc-100 border border-white/5 hover:border-white/20 bg-white/5 hover:bg-white/10 transition-all duration-300"
            >
              <ArrowLeft className="w-3 h-3" />
              Reset System View
            </button>

            {/* Section contents wrapper */}
            <div className="flex-1 flex flex-col">
              
              {/* 1. ABOUT SECTION */}
              {activeSection === "about" && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 font-mono">
                      <User className="w-4 h-4" />
                      Voyager Dossier
                    </div>
                    <h3 className="text-3xl font-extrabold tracking-tight text-white">About Me</h3>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-4">
                    <p className="text-sm md:text-base leading-relaxed text-zinc-300">
                      Hello! I am <span className="text-amber-300 font-semibold">{developerName}</span>, a tech explorer passionate about building high-fidelity interfaces and scalable computing architectures. Just like gravity structures cosmic bodies, I structure clean and efficient code systems.
                    </p>
                    <p className="text-sm md:text-base leading-relaxed text-zinc-300">
                      With several years of experience in the developer ecosystem, I specialize in React, Next.js, and Node.js. I thrive at the intersection of design mechanics and backend complexity, crafting beautiful, responsive user experiences.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-center">
                      <div className="text-2xl font-black text-amber-400">4+</div>
                      <div className="text-[10px] text-zinc-400 uppercase tracking-widest font-mono mt-1">Years Coding</div>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-center">
                      <div className="text-2xl font-black text-amber-400">20+</div>
                      <div className="text-[10px] text-zinc-400 uppercase tracking-widest font-mono mt-1">Projects Launched</div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a 
                      href="#download" 
                      className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-semibold text-sm transition-all duration-300 shadow-lg shadow-amber-500/20 active:scale-95"
                    >
                      <Download className="w-4 h-4" />
                      Download Orbit Resume
                    </a>
                    <button 
                      onClick={() => setActiveSection("contact")}
                      className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 font-semibold text-sm transition-all duration-300 active:scale-95"
                    >
                      Connect
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* 2. SKILLS SECTION */}
              {activeSection === "skills" && (
                <div className="space-y-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 font-mono">
                      <Cpu className="w-4 h-4" />
                      Technical Core
                    </div>
                    <h3 className="text-3xl font-extrabold tracking-tight text-white">Skills Stack</h3>
                  </div>

                  <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 no-scrollbar">
                    {/* Frontend */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1.5 font-mono">
                        <Code2 className="w-3.5 h-3.5 text-blue-400" />
                        Frontend Orbit
                      </h4>
                      <div className="space-y-2">
                        {skills.frontend.map((s) => (
                          <div key={s.name} className="space-y-1">
                            <div className="flex justify-between text-xs font-medium">
                              <span className="text-zinc-300">{s.name}</span>
                              <span className="text-zinc-400 font-mono">{s.level}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" style={{ width: `${s.level}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Backend */}
                    <div className="space-y-3 pt-2">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1.5 font-mono">
                        <Terminal className="w-3.5 h-3.5 text-purple-400" />
                        Backend Systems
                      </h4>
                      <div className="space-y-2">
                        {skills.backend.map((s) => (
                          <div key={s.name} className="space-y-1">
                            <div className="flex justify-between text-xs font-medium">
                              <span className="text-zinc-300">{s.name}</span>
                              <span className="text-zinc-400 font-mono">{s.level}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: `${s.level}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* DB & Cloud */}
                    <div className="space-y-3 pt-2">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1.5 font-mono">
                        <Database className="w-3.5 h-3.5 text-emerald-400" />
                        Databases & Cloud
                      </h4>
                      <div className="space-y-2">
                        {skills.database.map((s) => (
                          <div key={s.name} className="space-y-1">
                            <div className="flex justify-between text-xs font-medium">
                              <span className="text-zinc-300">{s.name}</span>
                              <span className="text-zinc-400 font-mono">{s.level}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" style={{ width: `${s.level}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 3. PROJECTS SECTION */}
              {activeSection === "projects" && (
                <div className="space-y-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 font-mono">
                      <FolderGit2 className="w-4 h-4" />
                      Created Systems
                    </div>
                    <h3 className="text-3xl font-extrabold tracking-tight text-white">Featured Projects</h3>
                  </div>

                  <div className="space-y-4 max-h-[360px] overflow-y-auto pr-1 no-scrollbar">
                    {projects.map((proj) => (
                      <div key={proj.title} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/15 transition-all duration-300 space-y-3 relative group">
                        {/* Inner soft glow */}
                        <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${proj.colorClass} opacity-[0.03] group-hover:opacity-[0.08] filter blur-xl rounded-full transition-opacity duration-300`} />
                        
                        <div className="flex items-start justify-between gap-4">
                          <h4 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">{proj.title}</h4>
                          <div className="flex gap-2.5">
                            <a href={proj.github} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors">
                              <Github className="w-4 h-4" />
                            </a>
                            <a href={proj.live} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors">
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </div>
                        </div>

                        <p className="text-xs md:text-sm text-zinc-300 leading-relaxed">{proj.description}</p>
                        
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {proj.tech.map((t) => (
                            <span key={t} className="text-[10px] font-semibold font-mono tracking-wider px-2 py-0.5 rounded-full bg-white/5 text-zinc-400 border border-white/5">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. EXPERIENCE SECTION */}
              {activeSection === "experience" && (
                <div className="space-y-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 font-mono">
                      <Briefcase className="w-4 h-4" />
                      Mission Logs
                    </div>
                    <h3 className="text-3xl font-extrabold tracking-tight text-white">Experience</h3>
                  </div>

                  <div className="space-y-6 pl-4 border-l border-white/10 relative max-h-[350px] overflow-y-auto pr-1 no-scrollbar">
                    {experience.map((exp) => (
                      <div key={exp.role} className="relative group space-y-2">
                        {/* Timeline dot */}
                        <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-amber-500 border border-zinc-950 group-hover:scale-125 transition-transform duration-300 group-hover:shadow-[0_0_10px_rgba(245,158,11,0.6)]" />
                        
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <div>
                            <h4 className="text-base font-extrabold text-white">{exp.role}</h4>
                            <p className="text-xs font-semibold text-amber-400/90 tracking-wide font-mono">{exp.company}</p>
                          </div>
                          <span className="text-[10px] font-semibold font-mono tracking-wider text-zinc-400 bg-white/5 px-2 py-0.5 rounded-md border border-white/5 self-start sm:self-center">
                            {exp.duration}
                          </span>
                        </div>
                        
                        <p className="text-xs md:text-sm text-zinc-300 leading-relaxed">{exp.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 5. CONTACT SECTION */}
              {activeSection === "contact" && (
                <div className="space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 font-mono">
                      <Mail className="w-4 h-4" />
                      Transceiver
                    </div>
                    <h3 className="text-2xl font-extrabold tracking-tight text-white">Send Transmission</h3>
                  </div>

                  <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[9px] font-mono uppercase tracking-widest text-zinc-400">Callsign (Name)</label>
                        <input 
                          type="text" 
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50 focus:bg-white/10 transition-colors"
                          placeholder="Commander Name"
                          required 
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-mono uppercase tracking-widest text-zinc-400">Frequency (Email)</label>
                        <input 
                          type="email" 
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50 focus:bg-white/10 transition-colors"
                          placeholder="explorer@galaxy.com"
                          required 
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase tracking-widest text-zinc-400">Encrypted Message</label>
                      <textarea 
                        rows={3} 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50 focus:bg-white/10 transition-colors resize-none"
                        placeholder="Type transmission payload here..."
                        required
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-md shadow-amber-500/10 active:scale-[0.98]"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Transmit Message
                    </button>
                  </form>

                  <div className="border-t border-white/10 pt-3 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-zinc-400">
                    <div className="flex gap-4">
                      <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors flex items-center gap-1">
                        <Github className="w-3.5 h-3.5" />
                        github
                      </a>
                      <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors flex items-center gap-1">
                        <Globe className="w-3.5 h-3.5" />
                        linkedin
                      </a>
                    </div>
                    <span className="text-zinc-500">Coordinates: Orbit-05</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Info Overlay showing active planet metadata on active state */}
      {activeSection !== "home" && activePlanetDetails && (
        <div className="fixed bottom-4 left-6 z-20 max-w-xs p-4 rounded-2xl glass-panel border border-white/5 space-y-1.5 hidden md:block">
          <div className="flex items-center gap-2 text-[10px] font-bold font-mono uppercase text-blue-400">
            <Info className="w-3.5 h-3.5" />
            Planet Telemetry
          </div>
          <p className="text-sm font-black text-white">{activePlanetDetails.name}</p>
          <div className="grid grid-cols-2 gap-2 text-[9px] font-mono text-zinc-400 pt-1 border-t border-white/5">
            <div>
              <span className="text-zinc-500">Orbit Radius:</span> {activePlanetDetails.radius} AU
            </div>
            <div>
              <span className="text-zinc-500">Body Size:</span> {activePlanetDetails.size * 1000} km
            </div>
          </div>
        </div>
      )}

      {/* Main Home Title Screen (Visible when viewing global system) */}
      <div 
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 text-center pointer-events-none z-20 w-full max-w-xl px-6 transition-all duration-700 ${
          activeSection === "home" 
            ? "opacity-100 translate-y-0" 
            : "opacity-0 translate-y-10"
        }`}
      >
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-3 text-[10px] uppercase font-mono tracking-widest text-amber-400">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          3D WebGL Space Map
        </div>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-2 uppercase drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
          {developerName}
        </h1>
        <p className="text-zinc-400 text-xs md:text-sm font-semibold tracking-wide uppercase drop-shadow-md">
          {developerTitle}
        </p>
        <p className="mt-4 text-[10px] text-zinc-500 uppercase font-mono tracking-widest hidden md:block">
          Left-click & drag to rotate 360° | Scroll to Zoom | Click planets to open dossiers
        </p>
      </div>

      {/* Ambient Status Indicators */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2 glass-panel px-3 py-1.5 rounded-full border border-white/5 text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
        <Maximize2 className="w-2.5 h-2.5 text-amber-500" />
        Interactive WebGL
      </div>
    </main>
  );
}
