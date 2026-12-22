import * as T from 'three';
export function groupBounds(group){
 if(group.userData.displayBounds)return group.userData.displayBounds.clone();
 return new T.Box3().setFromObject(group);
}
export function frameBounds(camera,controls,bounds,direction=[1,.6,.40],padding=1.20){
 if(bounds.isEmpty())return;
 const centre=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3());
 const radius=size.length()/2,fov=T.MathUtils.degToRad(camera.fov),horizontal=2*Math.atan(Math.tan(fov/2)*camera.aspect);
 const distance=radius/Math.sin(Math.min(fov,horizontal)/2)*padding;
 controls.reset();controls.target.copy(centre);camera.position.copy(centre).addScaledVector(new T.Vector3(...direction).normalize(),distance);controls.update();
}
