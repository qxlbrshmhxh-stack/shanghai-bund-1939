import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { COLORS, DEBUG, INITIAL_VIEW } from '../config.js';

export function createScene(container,options={}) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(COLORS.background);
  scene.fog = new THREE.Fog(COLORS.fog, 1650, 3100);
  const camera = new THREE.PerspectiveCamera(37, 1, 2, 4500);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  container.append(renderer.domElement);
  renderer.domElement.setAttribute('aria-label', 'Synthetic 3D district. Drag to orbit, right-drag to pan, and scroll to zoom.');
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = .065;
  controls.minDistance = 12; controls.maxDistance = 2600;
  controls.maxPolarAngle = Math.PI / 2.08;
  controls.minPolarAngle = .15;
  controls.enablePan = true;
  scene.add(new THREE.HemisphereLight('#b7c8d6', '#756954', 1.8));
  const sun = new THREE.DirectionalLight('#ffdfb0', 2.2);
  sun.position.set(420, 700, 380);
  sun.target.position.set(-170, 0, -140);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -620, right: 620, top: 620, bottom: -620, near: 1, far: 1800 });
  sun.shadow.normalBias = .12; sun.shadow.bias = -.0001;
  scene.add(sun, sun.target);
  if (DEBUG) {
    const grid = new THREE.GridHelper(1050, 42, '#847c70', '#a39b8d');
    grid.position.set(-150, -9.9, -145);
    grid.material.transparent = true; grid.material.opacity = .18;
    scene.add(grid);
    const axes = new THREE.AxesHelper(45); axes.position.set(280, .4, 400); scene.add(axes);
  }
  let framingScale = 1;
  const resize = () => {
    const width = container.clientWidth, height = container.clientHeight;
    renderer.setSize(width, height); camera.aspect = width / height;
    const nextScale = options.mapFraming===false?1:Math.max(1, 1.55 / camera.aspect);
    camera.position.sub(controls.target).multiplyScalar(nextScale / framingScale).add(controls.target);
    framingScale = nextScale;
    controls.maxDistance = 2100 * framingScale;
    if(options.mapFraming!==false){scene.fog.near = 1650 * framingScale;scene.fog.far = 3100 * framingScale;}
    camera.updateProjectionMatrix();
  };
  const reset = () => {
    // Flush residual damping before setting the home pose.
    controls.reset();
    camera.position.fromArray(INITIAL_VIEW.position);
    controls.target.fromArray(INITIAL_VIEW.target);
    camera.position.sub(controls.target).multiplyScalar(framingScale).add(controls.target);
    controls.update();
  };
  window.addEventListener('resize', resize);
  resize(); reset(); controls.saveState();
  return { scene, camera, renderer, controls, reset, dispose: () => window.removeEventListener('resize', resize) };
}
