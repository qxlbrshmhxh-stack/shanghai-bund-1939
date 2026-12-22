// Reversible scene calibration. Original architectural assets stay unchanged.
// Input/output are canonical asset metres, before frontage scaling.
export function calibratedPlanPoint(x,z,p){
 const plan=p.planCalibration;if(!plan)return[x,z];
 const knots=plan.depthKnots;let i=0;
 while(i<knots.length-2&&z>knots[i+1][0])i++;
 const [a,b]=knots.slice(i,i+2),depth=a[1]+(z-a[0])*(b[1]-a[1])/(b[0]-a[0]);
 const edge=p.nominalSpan[0];
 return [x<edge?edge+(x-edge)*plan.returnProjectionScale:x,depth];
}
