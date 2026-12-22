// Neutral XYZ fixture centred on the equator. No historical pixels are shipped.
export const GEO = { zoom:17, tileOrigin:[65536,65536], originPixel:[0,0], radius:6378137 };
export function pixelToLonLat([u,v]) {
 const n=256*2**GEO.zoom;
 return [(GEO.tileOrigin[0]*256+u)/n*360-180,Math.atan(Math.sinh(Math.PI*(1-2*(GEO.tileOrigin[1]*256+v)/n)))*180/Math.PI];
}
export const origin=pixelToLonLat(GEO.originPixel);
export function lonLatToLocal([lon,lat]) {
 const rad=Math.PI/180;
 return [(lon-origin[0])*rad*GEO.radius*Math.cos(origin[1]*rad),-(lat-origin[1])*rad*GEO.radius];
}
export const fromPixel=p=>lonLatToLocal(pixelToLonLat(p));
export const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
export function insetPolygon(points,inset) {
 const edges=points.map((p,i)=>{
  const q=points[(i+1)%points.length],dx=q[0]-p[0],dz=q[1]-p[1],len=Math.hypot(dx,dz);
  return {p:[p[0]-dz/len*inset,p[1]+dx/len*inset],v:[dx,dz]};
 });
 return edges.map((b,i)=>{
  const a=edges[(i+edges.length-1)%edges.length],cross=a.v[0]*b.v[1]-a.v[1]*b.v[0];
  if(Math.abs(cross)<1e-8)return b.p;
  const delta=[b.p[0]-a.p[0],b.p[1]-a.p[1]],t=(delta[0]*b.v[1]-delta[1]*b.v[0])/cross;
  return [a.p[0]+t*a.v[0],a.p[1]+t*a.v[1]];
 });
}
