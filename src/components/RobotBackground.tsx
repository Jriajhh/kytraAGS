import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface RobotBackgroundProps {
  scrollProgressRef: React.RefObject<number>;
}

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createRoundedVisorGeometry(width: number, height: number, radius: number, depth: number): THREE.ExtrudeGeometry {
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.03,
    bevelSegments: 4,
    curveSegments: 16,
  });
  geo.center();
  return geo;
}

function createBotGroup(disposables: Array<{ dispose: () => void }>) {
  const root = new THREE.Group();

  // Solana dark-tech matte & satin materials
  const matCream = new THREE.MeshStandardMaterial({
    color: 0x1c1d28,
    roughness: 0.45,
    metalness: 0.35,
  });
  const matSage = new THREE.MeshStandardMaterial({
    color: 0x2a243d,
    roughness: 0.38,
    metalness: 0.42,
  });
  const matSageSoft = new THREE.MeshStandardMaterial({
    color: 0x9945ff,
    emissive: 0x9945ff,
    emissiveIntensity: 0.2,
    roughness: 0.4,
    metalness: 0.35,
  });
  const matVisor = new THREE.MeshStandardMaterial({
    color: 0x07080c,
    roughness: 0.18,
    metalness: 0.6,
  });
  const matEye = new THREE.MeshStandardMaterial({
    color: 0x14f195,
    emissive: 0x14f195,
    emissiveIntensity: 0.95,
    roughness: 0.2,
    metalness: 0.0,
  });
  const matOrange = new THREE.MeshStandardMaterial({
    color: 0x00c2ff,
    emissive: 0x00c2ff,
    emissiveIntensity: 0.45,
    roughness: 0.3,
    metalness: 0.3,
  });
  disposables.push(matCream, matSage, matSageSoft, matVisor, matEye, matOrange);

  // 1. Torso (smooth Lathe silhouette like a ceramic desk toy)
  const torsoProfile = [
    new THREE.Vector2(0.0, -0.58),
    new THREE.Vector2(0.26, -0.57),
    new THREE.Vector2(0.46, -0.44),
    new THREE.Vector2(0.52, -0.18),
    new THREE.Vector2(0.49, 0.14),
    new THREE.Vector2(0.38, 0.36),
    new THREE.Vector2(0.24, 0.44),
    new THREE.Vector2(0.0, 0.45),
  ];
  const torsoGeo = new THREE.LatheGeometry(torsoProfile, 40);
  const torsoMesh = new THREE.Mesh(torsoGeo, matCream);
  torsoMesh.position.y = -0.34;
  root.add(torsoMesh);
  disposables.push(torsoGeo);

  // 2. Sage belly/chest panel accent
  const bellyGeo = new THREE.SphereGeometry(0.36, 32, 24);
  bellyGeo.scale(1.02, 0.82, 0.56);
  const bellyMesh = new THREE.Mesh(bellyGeo, matSageSoft);
  bellyMesh.position.set(0, -0.42, 0.25);
  root.add(bellyMesh);
  disposables.push(bellyGeo);

  // 3. Orange chest status button
  const chestDotGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.04, 24);
  chestDotGeo.rotateX(Math.PI / 2);
  const chestDotMesh = new THREE.Mesh(chestDotGeo, matOrange);
  chestDotMesh.position.set(0.14, -0.26, 0.45);
  root.add(chestDotMesh);
  disposables.push(chestDotGeo);

  // 4. Neck collar ring
  const collarGeo = new THREE.TorusGeometry(0.27, 0.055, 18, 40);
  collarGeo.rotateX(Math.PI / 2);
  const collarMesh = new THREE.Mesh(collarGeo, matSage);
  collarMesh.position.y = 0.12;
  root.add(collarMesh);
  disposables.push(collarGeo);

  // Head assembly (pivots gently independently)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.54, 0);
  root.add(headGroup);

  // 5. Head shell (soft rounded squircle-dome)
  const headGeo = new THREE.SphereGeometry(0.54, 42, 32);
  headGeo.scale(1.16, 0.86, 0.98);
  const headMesh = new THREE.Mesh(headGeo, matSage);
  headGroup.add(headMesh);
  disposables.push(headGeo);

  // 6. Recessed curved visor
  const visorGeo = createRoundedVisorGeometry(0.76, 0.42, 0.16, 0.08);
  const visorMesh = new THREE.Mesh(visorGeo, matVisor);
  visorMesh.position.set(0, -0.01, 0.47);
  headGroup.add(visorMesh);
  disposables.push(visorGeo);

  // 7 & 8. Friendly rounded eyes
  const eyeGeo = new THREE.CapsuleGeometry(0.042, 0.065, 8, 16);
  const leftEye = new THREE.Mesh(eyeGeo, matEye);
  leftEye.position.set(-0.15, 0.0, 0.53);
  const rightEye = new THREE.Mesh(eyeGeo, matEye);
  rightEye.position.set(0.15, 0.0, 0.53);
  headGroup.add(leftEye, rightEye);
  disposables.push(eyeGeo);

  // 9 & 10. Ear pods + orange trim rings
  const earGeo = new THREE.CapsuleGeometry(0.11, 0.08, 12, 20);
  const earRingGeo = new THREE.TorusGeometry(0.115, 0.018, 12, 28);
  earRingGeo.rotateY(Math.PI / 2);

  const leftEar = new THREE.Mesh(earGeo, matCream);
  leftEar.position.set(-0.63, -0.01, 0);
  const leftEarRing = new THREE.Mesh(earRingGeo, matOrange);
  leftEarRing.position.set(-0.57, -0.01, 0);

  const rightEar = new THREE.Mesh(earGeo, matCream);
  rightEar.position.set(0.63, -0.01, 0);
  const rightEarRing = new THREE.Mesh(earRingGeo, matOrange);
  rightEarRing.position.set(0.57, -0.01, 0);

  headGroup.add(leftEar, leftEarRing, rightEar, rightEarRing);
  disposables.push(earGeo, earRingGeo);

  // 11. Top antenna stem & warm orange bead
  const stemGeo = new THREE.CylinderGeometry(0.022, 0.032, 0.22, 16);
  const stemMesh = new THREE.Mesh(stemGeo, matCream);
  stemMesh.position.set(0, 0.52, -0.03);
  const tipGeo = new THREE.SphereGeometry(0.068, 24, 20);
  const tipMesh = new THREE.Mesh(tipGeo, matOrange);
  tipMesh.position.set(0, 0.65, -0.03);
  headGroup.add(stemMesh, tipMesh);
  disposables.push(stemGeo, tipGeo);

  // 12. Floating rounded arms
  const armGeo = new THREE.CapsuleGeometry(0.115, 0.24, 12, 20);
  const cuffGeo = new THREE.TorusGeometry(0.112, 0.018, 12, 24);
  cuffGeo.rotateX(Math.PI / 2);

  const leftArmGroup = new THREE.Group();
  leftArmGroup.position.set(-0.66, -0.32, 0.04);
  leftArmGroup.rotation.z = 0.22;
  const leftArmMesh = new THREE.Mesh(armGeo, matCream);
  const leftCuffMesh = new THREE.Mesh(cuffGeo, matSage);
  leftCuffMesh.position.y = -0.08;
  leftArmGroup.add(leftArmMesh, leftCuffMesh);

  const rightArmGroup = new THREE.Group();
  rightArmGroup.position.set(0.66, -0.32, 0.04);
  rightArmGroup.rotation.z = -0.22;
  const rightArmMesh = new THREE.Mesh(armGeo, matCream);
  const rightCuffMesh = new THREE.Mesh(cuffGeo, matSage);
  rightCuffMesh.position.y = -0.08;
  rightArmGroup.add(rightArmMesh, rightCuffMesh);

  root.add(leftArmGroup, rightArmGroup);
  disposables.push(armGeo, cuffGeo);

  return {
    root,
    headGroup,
    leftArmGroup,
    rightArmGroup,
    leftEye,
    rightEye,
  };
}

export function RobotBackground({ scrollProgressRef }: RobotBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();
    const disposables: Array<{ dispose: () => void }> = [];

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 430;
    const height = container.clientHeight || 620;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x0a0a0f, 0);

    const canvasEl = renderer.domElement;
    canvasEl.style.width = '100%';
    canvasEl.style.height = '100%';
    canvasEl.style.display = 'block';
    canvasEl.style.opacity = '0.82';
    canvasEl.setAttribute('aria-hidden', 'true');
    container.appendChild(canvasEl);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a0f, 0.11);

    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 40);
    camera.position.set(0, 0.05, 5.2);

    // Studio environment reflections for dark satin chassis
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.7;
    roomEnv.dispose();
    pmremGenerator.dispose();
    disposables.push(envTarget);

    // Solana dual-tone purple/green studio rim lighting
    const hemiLight = new THREE.HemisphereLight(0x9945ff, 0x0d1514, 1.1);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(2.4, 3.2, 3.6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x14f195, 1.35);
    rimLight.position.set(-3.0, 1.8, -2.0);
    scene.add(rimLight);

    const bot = createBotGroup(disposables);
    bot.root.position.set(0.76, 0.24, -0.3);
    bot.root.scale.setScalar(0.84);
    bot.root.rotation.set(0.08, -0.42, 0.05);
    scene.add(bot.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    // Smooth state variables (zero GC in loop)
    let smoothedScroll = 0;
    let blinkTimer = 2.6;
    let blinkAmount = 1;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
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

    function updatePose(delta: number, elapsed: number) {
      const targetScroll = scrollProgressRef.current ?? 0;
      smoothedScroll = THREE.MathUtils.damp(smoothedScroll, targetScroll, 4.5, delta);

      const breath = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.95);
      const sway = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.6);
      const armWave = prefersReducedMotion ? 0 : Math.sin(elapsed * 1.2);

      // Gentle breathing float in upper-right + scroll-following drift
      bot.root.position.y = 0.26 + breath * 0.07 - smoothedScroll * 0.36;
      bot.root.position.x = 0.82 + sway * 0.03 + smoothedScroll * 0.12;

      // Subtle tilt reacting smoothly to scroll
      bot.root.rotation.x = 0.08 + breath * 0.025 + smoothedScroll * 0.32;
      bot.root.rotation.y = -0.44 + sway * 0.08 - smoothedScroll * 0.44;
      bot.root.rotation.z = 0.05 + Math.cos(elapsed * 0.52) * 0.02 + smoothedScroll * 0.12;

      // Secondary head & arm organic micro-motion
      bot.headGroup.rotation.y = -0.06 + Math.sin(elapsed * 0.55) * 0.06 - smoothedScroll * 0.15;
      bot.headGroup.rotation.x = breath * 0.035 + smoothedScroll * 0.08;

      bot.leftArmGroup.position.y = -0.32 + armWave * 0.03;
      bot.leftArmGroup.rotation.z = 0.22 + armWave * 0.06;
      bot.rightArmGroup.position.y = -0.32 - armWave * 0.03;
      bot.rightArmGroup.rotation.z = -0.22 - armWave * 0.06;

      // Gentle friendly eye blink
      if (!prefersReducedMotion) {
        blinkTimer -= delta;
        if (blinkTimer <= 0) {
          const blinkPhase = -blinkTimer / 0.18;
          if (blinkPhase < 1) {
            blinkAmount = Math.max(0.12, Math.abs(Math.cos(blinkPhase * Math.PI)));
          } else {
            blinkAmount = 1;
            blinkTimer = 3.2 + (elapsed % 2.1);
          }
        }
        bot.leftEye.scale.y = blinkAmount;
        bot.rightEye.scale.y = blinkAmount;
      }
    }

    function renderFrame() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();
      updatePose(delta, elapsed);
      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        if (isSoftwareGl) {
          afterDraw(renderFrame);
        } else {
          frameId = requestAnimationFrame(renderFrame);
        }
      }
    }

    function handleResize() {
      if (!container || disposed) return;
      const nextWidth = container.clientWidth || 430;
      const nextHeight = container.clientHeight || 620;
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(nextWidth, nextHeight);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    }

    function handleContextLost(event: Event) {
      event.preventDefault();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
    }

    function handleContextRestored() {
      if (!disposed) {
        clock.start();
        renderFrame();
      }
    }

    canvasEl.addEventListener('webglcontextlost', handleContextLost);
    canvasEl.addEventListener('webglcontextrestored', handleContextRestored);
    window.addEventListener('resize', handleResize);

    // Initial render
    renderFrame();

    // If reduced motion is active, still react smoothly to scroll changes
    let scrollListener: (() => void) | null = null;
    if (prefersReducedMotion) {
      scrollListener = () => {
        if (!disposed) {
          updatePose(0.05, 0);
          renderer.render(scene, camera);
        }
      };
      window.addEventListener('scroll', scrollListener, { passive: true });
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      if (scrollListener) {
        window.removeEventListener('scroll', scrollListener);
      }
      canvasEl.removeEventListener('webglcontextlost', handleContextLost);
      canvasEl.removeEventListener('webglcontextrestored', handleContextRestored);

      for (const item of disposables) {
        item.dispose();
      }
      renderer.dispose();
      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, [scrollProgressRef]);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute right-[-32px] top-[76px] h-[250px] w-[210px] rounded-[96px] opacity-20"
          style={{
            background: 'linear-gradient(135deg, #9945FF 0%, #14F195 100%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
