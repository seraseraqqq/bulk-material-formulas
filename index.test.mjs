import test from "node:test";
import assert from "node:assert/strict";
import {
  cmuWallTakeoff,
  sonotubeConcrete,
  postHoleConcrete,
  logBoardFeet,
} from "./index.mjs";

test("CMU wall takeoff matches ASTM C90 geometry", () => {
  const r = cmuWallTakeoff({ lengthFt: 20, heightFt: 8, blockSize: "8x8x16", fillRatio: 1, wastePct: 5 });
  assert.equal(r.blocks, 189);
  assert.equal(r.mortarBags80, 16);
  assert.equal(r.coreBags80, 87);
});

test("Sonotube concrete matches ASTM C387 bag yields", () => {
  const r = sonotubeConcrete({ diameterIn: 12, depthIn: 48, count: 4, wastePct: 10 });
  assert.equal(r.bags80, 24);
  assert.equal(r.bags60, 31);
  assert.equal(r.bags40, 47);
});

test("Post hole concrete subtracts 4x4 post and bottom gravel", () => {
  const r = postHoleConcrete({ holeDiameterIn: 10, holeDepthIn: 30, gravelDepthIn: 6, postSize: "4x4", count: 10, wastePct: 10 });
  assert.equal(r.bags50FastSet, 28);
  assert.equal(r.gravelBagsHalfCuFt, 6);
});

test("Log board foot matches USDA Doyle, Scribner, and International 1/4-inch benchmarks", () => {
  const r = logBoardFeet({ dibIn: 16, lengthFt: 16 });
  assert.equal(r.doyleBf, 144);
  assert.ok(Math.abs(r.scribnerBf - 166.24) < 1e-6);
  assert.ok(r.internationalQuarterBf > 180 && r.internationalQuarterBf < 181);
});
