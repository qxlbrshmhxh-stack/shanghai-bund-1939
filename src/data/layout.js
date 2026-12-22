import { fromPixel, insetPolygon } from './geo.js';

// Invented coordinates on the neutral example grid, clockwise in the scene's X–Z plane.
const blockPixels = [
  [[-176, -134], [-36, -157], [-20, -32], [-151, -14]],
  [[-16, -160], [138, -187], [154, -61], [0, -36]],
  [[-146, 8], [-17, -9], [0, 119], [-118, 144]],
  [[4, -13], [157, -38], [172, 82], [23, 114]],
  [[-112, 169], [4, 144], [19, 252], [-95, 270]],
  [[27, 138], [175, 106], [192, 228], [44, 248]],
];

export const blocks = blockPixels.map(points => points.map(fromPixel));

export const studyBuildings = [
  { id: 'a', name: 'A · North frontage', block: 1, width: 47, depth: 20, height: 22 },
  { id: 'b', name: 'B · Central frontage', block: 3, width: 48, depth: 23, height: 29 },
  { id: 'c', name: 'C · South frontage', block: 5, width: 46, depth: 19, height: 16 },
];

export function frontagePose(block, setback = 3) {
  const [, start, end] = insetPolygon(block, setback);
  return {
    x: (start[0] + end[0]) / 2,
    z: (start[1] + end[1]) / 2,
    rotation: Math.atan2(start[1] - end[1], end[0] - start[0]),
  };
}
