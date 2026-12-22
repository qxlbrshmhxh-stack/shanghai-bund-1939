import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fromPixel, GEO, insetPolygon } from '../src/data/geo.js';
import { calibratedPlanPoint } from '../src/data/modelPlan.js';
import { blocks, frontagePose, studyBuildings } from '../src/data/layout.js';

test('tile origin and local axis/scale agree', () => {
  assert.deepEqual(fromPixel(GEO.originPixel).map(value => value || 0), [0, 0]);
  const [east, z] = fromPixel([256, 0]);
  const [x, south] = fromPixel([0, 256]);
  assert.equal(z || 0, 0);
  assert.equal(x || 0, 0);
  assert.ok(east > 298 && east < 306);
  assert.ok(south > 298 && south < 306);
});

test('polygon offset insets a clockwise square by metres', () => {
  assert.deepEqual(insetPolygon([[0, 0], [10, 0], [10, 10], [0, 10]], 2),
    [[2, 2], [8, 2], [8, 8], [2, 8]]);
});

test('synthetic models fit along their inset frontages and extend inside the blocks', () => {
  for (const building of studyBuildings) {
    const block = blocks[building.block];
    const [, a, b] = insetPolygon(block, 3);
    const pose = frontagePose(block);
    const along = [Math.cos(pose.rotation), -Math.sin(pose.rotation)];
    const inward = [Math.sin(pose.rotation), Math.cos(pose.rotation)];
    assert.ok(Math.hypot(b[0] - a[0], b[1] - a[1]) > building.width);
    for (const side of [-1, 1]) for (const depth of [0, building.depth]) {
      const x = pose.x + side * along[0] * building.width / 2 + depth * inward[0];
      const z = pose.z + side * along[1] * building.width / 2 + depth * inward[1];
      assert.ok(block.every(([ax, az], i) => {
        const [bx, bz] = block[(i + 1) % block.length];
        return (bx - ax) * (z - az) - (bz - az) * (x - ax) > 0;
      }));
    }
  }
});

test('plan adjustment supports identity and piecewise depth', () => {
  assert.deepEqual(calibratedPlanPoint(4, 7, {}), [4, 7]);
  const fit = { nominalSpan: [0, 8], planCalibration: {
    depthKnots: [[0, 0], [5, 4], [10, 10]], returnProjectionScale: .5,
  } };
  assert.deepEqual(calibratedPlanPoint(-4, 2.5, fit), [-2, 2]);
  assert.deepEqual(calibratedPlanPoint(6, 7.5, fit), [6, 7]);
});
