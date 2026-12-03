import { memo, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw, Sun, Layers, Palette } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { OptimizedImage } from './OptimizedImage';

type LightingMood = 'golden' | 'daylight' | 'evening';
type MaterialScheme = 'forest-walnut' | 'ivory-brass' | 'sage-oak';
type CameraPreset = 'overview' | 'elevation' | 'detail';

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();

function createTravertineTexture(renderer: THREE.WebGLRenderer): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#e7dfd0';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle =
        i % 3 === 0 ? 'rgba(201, 189, 168, 0.25)' : 'rgba(250, 247, 241, 0.22)';
      const y = (i * 19) % 256;
      const w = 60 + (i % 120);
      const x = (i * 37) % (256 - w);
      ctx.fillRect(x, y, w, 2);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 62);
    grad.addColorStop(0, 'rgba(15, 29, 23, 0.42)');
    grad.addColorStop(0.6, 'rgba(15, 29, 23, 0.14)');
    grad.addColorStop(1, 'rgba(15, 29, 23, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  return new THREE.CanvasTexture(canvas);
}

const CAMERA_PRESETS: Record<CameraPreset, { pos: [number, number, number]; look: [number, number, number] }> = {
  overview: { pos: [5.4, 3.2, 5.8], look: [0, 1.05, 0] },
  elevation: { pos: [0.1, 1.85, 6.8], look: [0, 1.1, 0] },
  detail: { pos: [-3.1, 2.1, 3.6], look: [0.2, 0.9, -0.3] },
};

const SCHEME_PALETTES: Record<
  MaterialScheme,
  { label: string; sofa: number; wood: number; wall: number; swatch: string }
> = {
  'forest-walnut': {
    label: 'Forest & Walnut',
    sofa: 0x162a22,
    wood: 0x4a3528,
    wall: 0xf2ece1,
    swatch: '#162A22',
  },
  'ivory-brass': {
    label: 'Ivory & Brass',
    sofa: 0xe6dfd1,
    wood: 0x6e503d,
    wall: 0xe8e0d2,
    swatch: '#E6DFD1',
  },
  'sage-oak': {
    label: 'Sage & Oak',
    sofa: 0x5c7060,
    wood: 0x85644a,
    wall: 0xf4f0e8,
    swatch: '#5C7060',
  },
};

export const ArchitecturalScene3D = memo(function ArchitecturalScene3D() {
  const { t } = useLanguage();
  const mountRef = useRef<HTMLDivElement>(null);
  const [mood, setMood] = useState<LightingMood>('golden');
  const [scheme, setScheme] = useState<MaterialScheme>('forest-walnut');
  const [preset, setPreset] = useState<CameraPreset>('overview');
  const [explode, setExplode] = useState(0);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const stateRef = useRef({
    mood,
    scheme,
    preset,
    explode: 0,
    cameraAnimating: false,
    isVisible: true,
  });

  const sceneRefs = useRef<{
    requestRender?: () => void;
    applyMood?: (m: LightingMood) => void;
    applyScheme?: (s: MaterialScheme) => void;
    triggerPreset?: (p: CameraPreset) => void;
  }>({});

  useEffect(() => {
    stateRef.current.mood = mood;
    sceneRefs.current.applyMood?.(mood);
    sceneRefs.current.requestRender?.();
  }, [mood]);

  useEffect(() => {
    stateRef.current.scheme = scheme;
    sceneRefs.current.applyScheme?.(scheme);
    sceneRefs.current.requestRender?.();
  }, [scheme]);

  useEffect(() => {
    stateRef.current.explode = explode;
    sceneRefs.current.requestRender?.();
  }, [explode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isLowPowerMobile =
      typeof window !== 'undefined' &&
      (window.innerWidth < 768 ||
        (typeof navigator !== 'undefined' &&
          navigator.hardwareConcurrency > 0 &&
          navigator.hardwareConcurrency <= 4));

    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl && !isLowPowerMobile,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 540;
    renderer.setSize(width, height);
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, isLowPowerMobile ? 1.5 : 2)
    );
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    const handleContextRestored = () => {
      setWebglFailed(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    const bgColor = new THREE.Color('#13221c');
    scene.background = bgColor;
    scene.fog = new THREE.FogExp2('#13221c', 0.045);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 80);
    camera.position.set(...CAMERA_PRESETS.overview.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.overview.look);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.2;
    controls.maxDistance = 10.5;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.update();

    // 3-Point Architectural Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xf6efe4, 0x1c2b24, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe7c2, 2.2);
    keyLight.position.set(5.5, 7.5, 4.5);
    keyLight.castShadow = !isSoftwareGl;
    const shadowRes = isLowPowerMobile ? 512 : 1024;
    keyLight.shadow.mapSize.set(shadowRes, shadowRes);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 22;
    const d = 4.5;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc8dcd3, 0.85);
    rimLight.position.set(-5, 4, -5);
    scene.add(rimLight);

    const covePoint = new THREE.PointLight(0xffd79e, 1.6, 9, 1.8);
    covePoint.position.set(0, 2.45, -0.35);
    scene.add(covePoint);

    // Materials
    const travertineTex = createTravertineTexture(renderer);
    const contactShadowTex = createContactShadowTexture();

    const plinthMat = new THREE.MeshStandardMaterial({
      map: travertineTex,
      roughness: 0.58,
      metalness: 0.04,
    });
    const wallMat = new THREE.MeshStandardMaterial({
      color: SCHEME_PALETTES['forest-walnut'].wall,
      roughness: 0.84,
      metalness: 0.02,
    });
    const woodMat = new THREE.MeshStandardMaterial({
      color: SCHEME_PALETTES['forest-walnut'].wood,
      roughness: 0.48,
      metalness: 0.06,
    });
    const sofaMat = new THREE.MeshPhysicalMaterial({
      color: SCHEME_PALETTES['forest-walnut'].sofa,
      roughness: 0.82,
      metalness: 0.02,
      sheen: 0.65,
      sheenRoughness: 0.6,
      sheenColor: new THREE.Color(0x9fb8a8),
    });
    const brassMat = new THREE.MeshPhysicalMaterial({
      color: 0xc9a86e,
      roughness: 0.22,
      metalness: 0.92,
      anisotropy: 0.6,
    });
    const alabasterMat = new THREE.MeshStandardMaterial({
      color: 0xfaf4e8,
      emissive: 0xffd79b,
      emissiveIntensity: 0.35,
      roughness: 0.35,
      metalness: 0.05,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xdce6df,
      roughness: 0.08,
      metalness: 0.05,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    });

    // Ground Contact Shadow Plane
    const shadowGeo = new THREE.PlaneGeometry(7.2, 5.6);
    const shadowPlane = new THREE.Mesh(
      shadowGeo,
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.01;
    scene.add(shadowPlane);

    // Composite Architectural Pavilion Group
    const pavilion = new THREE.Group();
    scene.add(pavilion);

    // Layer 1: Travertine Base Plinth + Brass Inlay Border
    const baseGroup = new THREE.Group();
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.16, 3.8), plinthMat);
    plinth.position.y = 0.08;
    plinth.receiveShadow = true;
    baseGroup.add(plinth);

    const rug = new THREE.Mesh(
      new THREE.BoxGeometry(3.5, 0.03, 2.3),
      new THREE.MeshStandardMaterial({ color: 0xddd4c4, roughness: 0.94, metalness: 0 })
    );
    rug.position.set(0, 0.175, 0.28);
    rug.receiveShadow = true;
    baseGroup.add(rug);

    const brassTrim = new THREE.Mesh(new THREE.BoxGeometry(5.04, 0.025, 3.84), brassMat);
    brassTrim.position.y = 0.04;
    baseGroup.add(brassTrim);
    pavilion.add(baseGroup);

    // Layer 2: Architectural Backdrop Wall & Fluted Walnut Slats
    const wallGroup = new THREE.Group();
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(4.8, 2.65, 0.14), wallMat);
    backWall.position.set(0, 1.48, -1.72);
    backWall.castShadow = true;
    backWall.receiveShadow = true;
    wallGroup.add(backWall);

    // Fluted Walnut Timber Slats via InstancedMesh (adaptive density on mobile)
    const slatCount = isLowPowerMobile ? 18 : 26;
    const slatStep = 3.9 / (slatCount - 1);
    const slatGeo = new THREE.BoxGeometry(isLowPowerMobile ? 0.085 : 0.065, 2.48, 0.06);
    const slats = new THREE.InstancedMesh(slatGeo, woodMat, slatCount);
    slats.castShadow = true;
    slats.receiveShadow = true;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < slatCount; i++) {
      dummy.position.set(-1.95 + i * slatStep, 1.48, -1.62);
      dummy.updateMatrix();
      slats.setMatrixAt(i, dummy.matrix);
    }
    slats.computeBoundingSphere();
    wallGroup.add(slats);

    // Brass Diagonal Architectural Inlay Accent
    const inlay = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.02, 0.075), brassMat);
    inlay.position.set(1.15, 1.75, -1.61);
    wallGroup.add(inlay);

    // Framed Artwork Panel on Wall
    const artFrame = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.18, 0.05), brassMat);
    artFrame.position.set(-1.15, 1.58, -1.57);
    wallGroup.add(artFrame);
    const artCanvas = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 1.1, 0.06),
      new THREE.MeshStandardMaterial({ color: 0xe3d6c1, roughness: 0.78 })
    );
    artCanvas.position.set(-1.15, 1.58, -1.56);
    wallGroup.add(artCanvas);

    // Side Fluted Glass Architectural Partition
    const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.55, 2.4), glassMat);
    sideGlass.position.set(-2.35, 1.44, -0.45);
    sideGlass.renderOrder = 2;
    wallGroup.add(sideGlass);
    const sideFrameTop = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, 2.44), brassMat);
    sideFrameTop.position.set(-2.35, 2.72, -0.45);
    wallGroup.add(sideFrameTop);
    pavilion.add(wallGroup);

    // Layer 3: Sculptural Curved Lounge Furniture & Lathe Ceramic Vessel
    const furnitureGroup = new THREE.Group();
    const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.24, 0.92), sofaMat);
    sofaBase.position.set(0.15, 0.36, -0.45);
    sofaBase.castShadow = true;
    sofaBase.receiveShadow = true;
    furnitureGroup.add(sofaBase);

    const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.56, 0.22), sofaMat);
    sofaBack.position.set(0.15, 0.68, -0.82);
    sofaBack.castShadow = true;
    furnitureGroup.add(sofaBack);

    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.44, 0.92), sofaMat);
    armL.position.set(-0.99, 0.54, -0.45);
    armL.castShadow = true;
    furnitureGroup.add(armL);

    const armR = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.44, 0.92), sofaMat);
    armR.position.set(1.29, 0.54, -0.45);
    armR.castShadow = true;
    furnitureGroup.add(armR);

    // Coffee Table Plinth
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.09, 0.78), plinthMat);
    tableTop.position.set(0.15, 0.46, 0.58);
    tableTop.castShadow = true;
    tableTop.receiveShadow = true;
    furnitureGroup.add(tableTop);

    const tablePedestal = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.26, 0.42), woodMat);
    tablePedestal.position.set(0.15, 0.3, 0.58);
    tablePedestal.castShadow = true;
    furnitureGroup.add(tablePedestal);

    // Sculpted Ceramic Vessel (LatheGeometry)
    const lathePts = [
      new THREE.Vector2(0.01, 0),
      new THREE.Vector2(0.09, 0.02),
      new THREE.Vector2(0.13, 0.11),
      new THREE.Vector2(0.06, 0.22),
      new THREE.Vector2(0.07, 0.27),
      new THREE.Vector2(0.045, 0.27),
    ];
    const vessel = new THREE.Mesh(
      new THREE.LatheGeometry(lathePts, 24),
      new THREE.MeshStandardMaterial({ color: 0x262925, roughness: 0.4, metalness: 0.12 })
    );
    vessel.position.set(-0.12, 0.505, 0.55);
    vessel.castShadow = true;
    furnitureGroup.add(vessel);

    // Brass Tray on Coffee Table
    const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.02, 24), brassMat);
    tray.position.set(0.42, 0.515, 0.62);
    furnitureGroup.add(tray);
    pavilion.add(furnitureGroup);

    // Layer 4: Ceiling Canopy & Brass Ring Chandelier
    const ceilingGroup = new THREE.Group();
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.14, 3.8), wallMat);
    canopy.position.set(0, 2.86, 0);
    canopy.castShadow = true;
    ceilingGroup.add(canopy);

    const coveStrip = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.03, 3.3), alabasterMat);
    coveStrip.position.set(0, 2.77, 0);
    ceilingGroup.add(coveStrip);

    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.56, 12), brassMat);
    rod.position.set(0.15, 2.5, 0.15);
    ceilingGroup.add(rod);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.022, 16, 48), brassMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0.15, 2.22, 0.15);
    ceilingGroup.add(ring);

    for (let g = 0; g < 6; g++) {
      const ang = (g / 6) * Math.PI * 2;
      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 16), alabasterMat);
      globe.position.set(
        0.15 + Math.cos(ang) * 0.62,
        2.16,
        0.15 + Math.sin(ang) * 0.62
      );
      ceilingGroup.add(globe);
    }
    pavilion.add(ceilingGroup);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // State transition helpers
    let currentExplode = 0;
    let renderBusy = false;
    let renderDirty = false;
    let frameId = 0;
    let lastTime = performance.now();

    const applyMood = (m: LightingMood) => {
      if (m === 'golden') {
        keyLight.color.setHex(0xffe4bc);
        keyLight.intensity = 2.2;
        hemiLight.intensity = 0.75;
        covePoint.intensity = 1.6;
        alabasterMat.emissiveIntensity = 0.4;
        bgColor.set('#13221c');
      } else if (m === 'daylight') {
        keyLight.color.setHex(0xffffff);
        keyLight.intensity = 2.5;
        hemiLight.intensity = 1.05;
        covePoint.intensity = 0.8;
        alabasterMat.emissiveIntensity = 0.15;
        bgColor.set('#1b2e26');
      } else {
        keyLight.color.setHex(0xc4d0e0);
        keyLight.intensity = 0.85;
        hemiLight.intensity = 0.4;
        covePoint.intensity = 2.6;
        alabasterMat.emissiveIntensity = 0.9;
        bgColor.set('#0c1511');
      }
      scene.background = bgColor;
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(bgColor);
      }
    };

    const applyScheme = (s: MaterialScheme) => {
      const pal = SCHEME_PALETTES[s];
      sofaMat.color.setHex(pal.sofa);
      woodMat.color.setHex(pal.wood);
      wallMat.color.setHex(pal.wall);
    };

    const triggerPreset = (p: CameraPreset) => {
      stateRef.current.preset = p;
      stateRef.current.cameraAnimating = true;
      requestRender();
    };

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (!stateRef.current.isVisible) {
        return;
      }
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        renderDirty = false;
        const now = performance.now();
        const delta = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        const targetExp = stateRef.current.explode;
        const expDiff = Math.abs(targetExp - currentExplode);
        if (expDiff > 0.001) {
          currentExplode = THREE.MathUtils.damp(currentExplode, targetExp, 7, delta);
          ceilingGroup.position.y = currentExplode * 1.15;
          wallGroup.position.z = -currentExplode * 0.75;
          furnitureGroup.position.y = currentExplode * 0.25;
          renderDirty = true;
        } else if (currentExplode !== targetExp) {
          currentExplode = targetExp;
          ceilingGroup.position.y = currentExplode * 1.15;
          wallGroup.position.z = -currentExplode * 0.75;
          furnitureGroup.position.y = currentExplode * 0.25;
        }

        if (stateRef.current.cameraAnimating) {
          const targetSpec = CAMERA_PRESETS[stateRef.current.preset];
          _targetPos.set(...targetSpec.pos);
          _targetLook.set(...targetSpec.look);
          camera.position.lerp(_targetPos, 1 - Math.exp(-5.5 * delta));
          controls.target.lerp(_targetLook, 1 - Math.exp(-5.5 * delta));
          if (
            camera.position.distanceTo(_targetPos) < 0.02 &&
            controls.target.distanceTo(_targetLook) < 0.02
          ) {
            stateRef.current.cameraAnimating = false;
          } else {
            renderDirty = true;
          }
        }

        if (!prefersReducedMotion && !stateRef.current.cameraAnimating) {
          // Subtle gallery rotation while idle when damping
        }

        const controlsMoving = controls.update();
        if (controlsMoving) {
          renderDirty = true;
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    const onControlStart = () => {
      stateRef.current.cameraAnimating = false;
    };
    const onControlChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('change', onControlChange);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', onResize);

    const visibilityObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const visible = entries[0]?.isIntersecting ?? true;
              const wasVisible = stateRef.current.isVisible;
              stateRef.current.isVisible = visible;
              if (visible && !wasVisible) {
                lastTime = performance.now();
                requestRender();
              }
            },
            { rootMargin: '120px 0px' }
          )
        : null;
    visibilityObserver?.observe(container);

    sceneRefs.current = { requestRender, applyMood, applyScheme, triggerPreset };
    applyMood(stateRef.current.mood);
    applyScheme(stateRef.current.scheme);
    requestRender();

    return () => {
      visibilityObserver?.disconnect();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlChange);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      travertineTex.dispose();
      contactShadowTex.dispose();
      renderer.dispose();
    };
  }, []);

  const handlePresetClick = (p: CameraPreset) => {
    setPreset(p);
    sceneRefs.current.triggerPreset?.(p);
  };

  return (
    <section
      id="spatial-experience"
      className="relative bg-[#13221C] text-[#F7F4EE] py-20 lg:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#D6BA8A] mb-3">
              {t.scene3d.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#F7F4EE] text-balance leading-[1.14]">
              {t.scene3d.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#D6D2C9] max-w-md leading-relaxed">
            {t.scene3d.description}
          </p>
        </div>

        {/* Dedicated 3D Viewport Container */}
        <div className="relative w-full h-[460px] sm:h-[540px] lg:h-[620px] border border-[#F7F4EE]/15 bg-[#0F1D17] overflow-hidden">
          {webglFailed ? (
            <div className="relative w-full h-full">
              <OptimizedImage
                src={STUDIO_CONFIG.images.heroLivingRoom}
                alt={t.scene3d.studyLabel}
                sizes="(max-width: 1280px) 95vw, 1200px"
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D17] via-transparent to-transparent flex items-end p-8">
                <p className="text-sm text-[#F7F4EE]">
                  {t.scene3d.fallbackNotice}
                </p>
              </div>
            </div>
          ) : (
            <div
              ref={mountRef}
              className="w-full h-full cursor-grab active:cursor-grabbing"
              aria-label={t.scene3d.studyLabel}
            />
          )}

          {/* Top-Left Minimal Spec Label (solid/rgba surface, no backdrop-filter over WebGL) */}
          <div className="pointer-events-none absolute top-3 left-3 sm:top-6 sm:left-6 max-w-[calc(100%-1.5rem)] bg-[#0F1D17]/90 border border-[#F7F4EE]/15 px-3 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs text-[#E2DACB]">
            <span className="font-medium text-[#F7F4EE]">{t.scene3d.studyLabel}</span>
            <span className="mx-1.5 sm:mx-2 text-[#D6BA8A]" aria-hidden="true">
              ·
            </span>
            <span>{t.scene3d.orbitHint}</span>
          </div>

          {/* Collapsible Bottom Control Dock (Zero Viewport Occlusion, no backdrop-filter) */}
          {!webglFailed && (
            <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] sm:w-[calc(100%-2rem)] max-w-[900px] z-10 flex flex-col items-center">
              <button
                type="button"
                onClick={() => setDockCollapsed((v) => !v)}
                className="px-4 py-1.5 text-xs font-medium bg-[#162A22]/95 text-[#F7F4EE] border border-b-0 border-[#F7F4EE]/20 flex items-center gap-1.5 hover:bg-[#1F3B30] transition-colors cursor-pointer"
              >
                {dockCollapsed ? (
                  <>
                    <ChevronUp className="w-3.5 h-3.5 text-[#D6BA8A]" />
                    <span>{t.scene3d.showControls}</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-3.5 h-3.5 text-[#D6BA8A]" />
                    <span>{t.scene3d.hideControls}</span>
                  </>
                )}
              </button>

              {!dockCollapsed && (
                <div className="w-full max-h-[220px] sm:max-h-none overflow-y-auto bg-[#0F1D17]/95 border border-[#F7F4EE]/20 px-3 py-3 sm:px-6 sm:py-4 flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
                  {/* Lighting Mood */}
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 max-w-full">
                    <Sun className="w-4 h-4 text-[#D6BA8A] shrink-0" aria-hidden="true" />
                    <div className="flex flex-wrap items-center gap-1 bg-[#162A22] p-1 border border-[#F7F4EE]/10">
                      {(
                        [
                          { id: 'golden', label: t.scene3d.moods.golden },
                          { id: 'daylight', label: t.scene3d.moods.daylight },
                          { id: 'evening', label: t.scene3d.moods.evening },
                        ] as const
                      ).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setMood(item.id)}
                          className={`px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs whitespace-nowrap transition-colors cursor-pointer ${
                            mood === item.id
                              ? 'bg-[#C4A46D] text-[#0F1D17] font-semibold'
                              : 'text-[#E2DACB] hover:text-white'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Material Palette Swatches */}
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 max-w-full">
                    <Palette className="w-4 h-4 text-[#D6BA8A] shrink-0" aria-hidden="true" />
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(Object.keys(SCHEME_PALETTES) as MaterialScheme[]).map((key) => {
                        const item = SCHEME_PALETTES[key];
                        const localizedLabel = t.scene3d.schemes[key];
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setScheme(key)}
                            title={localizedLabel}
                            className={`px-2.5 py-1 text-xs border flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                              scheme === key
                                ? 'border-[#D6BA8A] bg-[#1F3B30] text-[#F7F4EE]'
                                : 'border-[#F7F4EE]/15 text-[#D6D2C9] hover:border-[#F7F4EE]/40'
                            }`}
                          >
                            <span
                              className="w-2.5 h-2.5 inline-block border border-white/30"
                              style={{ backgroundColor: item.swatch }}
                            />
                            <span className="hidden sm:inline">{localizedLabel}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Exploded Architectural Layering */}
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#D6BA8A] shrink-0" aria-hidden="true" />
                    <label htmlFor="explode-range" className="text-xs text-[#E2DACB] whitespace-nowrap">
                      {t.scene3d.layersLabel}
                    </label>
                    <input
                      id="explode-range"
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={explode}
                      onChange={(e) => setExplode(parseFloat(e.target.value))}
                      className="w-18 sm:w-24 accent-[#C4A46D] cursor-pointer"
                    />
                  </div>

                  {/* Camera Presets */}
                  <div className="flex flex-wrap items-center gap-1.5 max-w-full">
                    {(
                      [
                        { id: 'overview', label: t.scene3d.cameras.overview },
                        { id: 'elevation', label: t.scene3d.cameras.elevation },
                        { id: 'detail', label: t.scene3d.cameras.detail },
                      ] as const
                    ).map((cam) => (
                      <button
                        key={cam.id}
                        type="button"
                        onClick={() => handlePresetClick(cam.id)}
                        className={`px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs whitespace-nowrap border transition-colors cursor-pointer ${
                          preset === cam.id
                            ? 'border-[#C4A46D] text-[#D6BA8A]'
                            : 'border-[#F7F4EE]/15 text-[#D6D2C9] hover:text-white'
                        }`}
                      >
                        {cam.label}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setExplode(0);
                        handlePresetClick('overview');
                      }}
                      title={t.scene3d.resetTitle}
                      aria-label={t.scene3d.resetTitle}
                      className="p-1.5 border border-[#F7F4EE]/15 text-[#E2DACB] hover:text-white hover:border-[#C4A46D] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
});
