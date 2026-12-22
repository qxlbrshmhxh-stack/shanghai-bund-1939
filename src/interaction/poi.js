import * as THREE from 'three';

export function setupPOI({ camera, renderer, district, landmarkGroups, select }) {
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const canvas = renderer.domElement;
  let start = null;
  const boxes=new Map(landmarkGroups.map(g=>[g,new THREE.Box3().setFromObject(g)]));
  const hit = (event,precise=true) => {
    const rect = canvas.getBoundingClientRect();
    pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, -(event.clientY - rect.top) / rect.height * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    // Cheap hover bounds; detailed triangle picking is needed only on a click.
    const candidates=landmarkGroups.filter(g=>raycaster.ray.intersectsBox(g.userData.displayBounds??boxes.get(g)));
    if(!candidates.length)return null;
    if(!precise)return candidates[0].userData.id;
    // Foreground ordinary buildings still occlude landmarks.
    const targets=[];district.traverseVisible(o=>{if(o.isMesh)targets.push(o);});
    return raycaster.intersectObjects(targets, false)[0]?.object.userData.landmarkId ?? null;
  };
  canvas.addEventListener('pointerdown', e => { start = { x: e.clientX, y: e.clientY, id: e.pointerId, button: e.button }; });
  canvas.addEventListener('pointerup', e => {
    if (start && start.id === e.pointerId && start.button === 0 && Math.hypot(e.clientX - start.x, e.clientY - start.y) < 5) select(hit(e));
    start = null;
  });
  canvas.addEventListener('pointercancel', () => { start = null; });
  canvas.addEventListener('pointermove', e => { if (!e.buttons) canvas.style.cursor = hit(e,false) ? 'pointer' : 'grab'; });
  canvas.addEventListener('contextmenu', e => e.preventDefault());
}
