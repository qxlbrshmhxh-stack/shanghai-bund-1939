import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import pavilionUrl from '../examples/frontage-envelope.gltf?url';
import { blocks, frontagePose, studyBuildings } from './data/layout.js';
import { insetPolygon } from './data/geo.js';
import { setupPOI } from './interaction/poi.js';
import { createScene } from './scene/createScene.js';
import { frameBounds } from './scene/framing.js';
import './styles.css';

const viewport = document.querySelector('#viewport');
const status = document.querySelector('#status');
const buildingList = document.querySelector('#building-list');
const selection = document.querySelector('#selection');
const studyMaterial = new THREE.MeshStandardMaterial({ color: '#a75a40' });
const selectedMaterial = new THREE.MeshStandardMaterial({ color: '#286454' });
const contextMaterial = new THREE.MeshStandardMaterial({ color: '#a9aa98' });
const streetMaterial = new THREE.LineBasicMaterial({ color: '#96632f' });
const blockMaterial = new THREE.MeshStandardMaterial({ color: '#d8d2bb' });
const views = {
  overview: { direction: [1, .90, .87], label: 'Oblique overview' },
  plan: { direction: [0, 1, .0001], label: 'North-up plan view' },
  frontage: { direction: [1, .34, .24], label: 'Street frontage view' },
};

function plane(points, material, elevation) {
  const shape = new THREE.Shape(points.map(([x, z]) => new THREE.Vector2(x, -z)));
  const geometry = new THREE.ShapeGeometry(shape);
  geometry.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.y = elevation;
  mesh.receiveShadow = true;
  return mesh;
}

function mass(width, height, depth) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), contextMaterial);
  mesh.position.y = height / 2;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

async function start() {
  const { scene, camera, renderer, controls } = createScene(viewport);
  const district = new THREE.Group();
  const buildings = new Map();
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(500, 620),
    new THREE.MeshStandardMaterial({ color: '#b8bbb6' }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  ground.position.set(0, -.08, 47);
  scene.add(ground, district);

  blocks.forEach((points, index) => {
    district.add(plane(points, blockMaterial, 0));
    const minX = Math.min(...points.map(p => p[0]));
    const minZ = Math.min(...points.map(p => p[1]));
    const maxX = Math.max(...points.map(p => p[0]));
    const maxZ = Math.max(...points.map(p => p[1]));
    const rows = [minZ * .65 + maxZ * .35, minZ * .32 + maxZ * .68];
    rows.forEach((z, row) => {
      const volume = mass(15, 8 + (index + row) % 4 * 2, 12);
      volume.position.x = minX * .62 + maxX * .38;
      volume.position.z = z;
      district.add(volume);
    });
  });

  const { scene: asset } = await new GLTFLoader().loadAsync(pavilionUrl);
  for (const data of studyBuildings) {
    const block = blocks[data.block];
    const pose = frontagePose(block);
    const group = asset.clone();
    group.scale.set(data.width, data.height, data.depth);
    // The edge lies along the local +X axis. The volume extends inward along +Z.
    group.position.set(pose.x + Math.sin(pose.rotation) * data.depth / 2, 0,
      pose.z + Math.cos(pose.rotation) * data.depth / 2);
    group.rotation.y = pose.rotation;
    group.userData.id = data.id;
    group.traverse(child => {
      if (!child.isMesh) return;
      child.material = studyMaterial;
      child.castShadow = true;
      child.receiveShadow = true;
      child.userData.landmarkId = data.id;
    });
    const edge = insetPolygon(block, 3).slice(1, 3).map(([x, z]) => new THREE.Vector3(x, .06, z));
    district.add(group, new THREE.Line(new THREE.BufferGeometry().setFromPoints(edge), streetMaterial));
    buildings.set(data.id, group);
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.building = data.id;
    button.setAttribute('aria-pressed', 'false');
    button.textContent = data.name;
    button.addEventListener('click', () => select(data.id));
    buildingList.append(button);
  }

  function select(id) {
    for (const [key, group] of buildings) {
      group.traverse(child => {
        if (child.isMesh) child.material = key === id ? selectedMaterial : studyMaterial;
      });
    }
    buildingList.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.building === id));
    });
    const building = studyBuildings.find(data => data.id === id);
    selection.textContent = building
      ? `${building.width} m frontage · ${building.depth} m depth · ${building.height} m height. Setback 3 m.`
      : 'Select a building to see its dimensions.';
  }

  const bounds = new THREE.Box3().setFromObject(district);
  const viewButtons = document.querySelectorAll('[data-view]');
  function setView(view) {
    frameBounds(camera, controls, bounds, views[view].direction, 0.87);
    renderer.render(scene, camera);
    viewport.dataset.view = view;
    document.querySelector('#view-name').textContent = views[view].label;
    viewButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.view === view)));
  }

  // Permit a near-vertical plan camera in the example.
  controls.minPolarAngle = .0001;
  controls.maxPolarAngle = Math.PI / 2.03;
  const cameraAtStart = new THREE.Vector3();
  const targetAtStart = new THREE.Vector3();
  let interacting = false;
  controls.addEventListener('start', () => {
    interacting = true;
    cameraAtStart.copy(camera.position);
    targetAtStart.copy(controls.target);
  });
  controls.addEventListener('end', () => { interacting = false; });
  controls.addEventListener('change', () => {
    if (!interacting || viewport.dataset.view === 'custom') return;
    const movement = cameraAtStart.distanceToSquared(camera.position)
      + targetAtStart.distanceToSquared(controls.target);
    if (movement < .0001) return;
    viewport.dataset.view = 'custom';
    document.querySelector('#view-name').textContent = 'Custom view';
    viewButtons.forEach(button => button.setAttribute('aria-pressed', 'false'));
  });
  viewButtons.forEach(button => button.addEventListener('click', () => setView(button.dataset.view)));
  const landmarkGroups = [...buildings.values()];
  setupPOI({ camera, renderer, district, landmarkGroups, select });
  window.addEventListener('keydown', event => { if (event.key === 'Escape') select(null); });
  setView('overview');
  status.dataset.ready = 'true';
  status.textContent = 'Synthetic glTF and scene loaded.';
  renderer.setAnimationLoop(() => {
    controls.update();
    renderer.render(scene, camera);
  });
}

start().catch(error => {
  status.textContent = 'The 3D scene could not load. Check WebGL 2 support and reload.';
  console.error(error);
});
