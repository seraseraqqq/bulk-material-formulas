/**
 * BulkCalc Open Material & Forestry Formulas (MIT)
 * Interactive tools & free embeddable widgets: https://bulkcalc.org/
 */

export const BULK_DENSITIES_LB_PER_YD3 = Object.freeze({
  crushedGravel: 2800,
  gravel57Limestone: 2700,
  roadBase411: 3000,
  peaGravel: 2600,
  riverRock: 2700,
  lavaRock: 1000,
  drySand: 2700,
  dampSand: 3200,
  screenedTopsoil: 2200,
  fillDirt: 2500,
  compost: 1200,
  woodMulch: 700,
});

export const CONCRETE_BAG_YIELD_FT3 = Object.freeze({
  40: 0.3,
  50: 0.375,
  60: 0.45,
  80: 0.6,
});

export const CMU_SPECS = Object.freeze({
  "4x8x16": { coreFt3: 0.09, mortarPer80LbBag: 16 },
  "6x8x16": { coreFt3: 0.195, mortarPer80LbBag: 14 },
  "8x8x16": { coreFt3: 0.275, mortarPer80LbBag: 12.5 },
  "12x8x16": { coreFt3: 0.445, mortarPer80LbBag: 10.5 },
});

export const POST_CROSS_SECTION_FT2 = Object.freeze({
  "4x4": (3.5 * 3.5) / 144,
  "4x6": (3.5 * 5.5) / 144,
  "6x6": (5.5 * 5.5) / 144,
  round4: (Math.PI * 2 * 2) / 144,
  steel238: (Math.PI * 1.1875 * 1.1875) / 144,
  none: 0,
});

export function cmuWallTakeoff({
  lengthFt,
  heightFt,
  blockSize = "8x8x16",
  fillRatio = 1,
  excludeFt2 = 0,
  wastePct = 5,
}) {
  const spec = CMU_SPECS[blockSize];
  if (!spec) throw new Error(`Unsupported CMU size: ${blockSize}`);
  const netAreaFt2 = lengthFt * heightFt - excludeFt2;
  if (netAreaFt2 <= 0) throw new Error("Net wall area must be positive.");
  const factor = 1 + wastePct / 100;
  const rawBlocks = netAreaFt2 * 1.125;
  const blocks = Math.ceil(rawBlocks * factor - 1e-10);
  const mortarBags80 = Math.ceil(blocks / spec.mortarPer80LbBag - 1e-10);
  const coreFt3 = rawBlocks * spec.coreFt3 * fillRatio * factor;
  return {
    netAreaFt2,
    blocks,
    mortarBags80,
    coreFt3,
    coreYd3: coreFt3 / 27,
    coreBags80: coreFt3 > 0 ? Math.ceil(coreFt3 / 0.6 - 1e-10) : 0,
    coreBags60: coreFt3 > 0 ? Math.ceil(coreFt3 / 0.45 - 1e-10) : 0,
  };
}

export function sonotubeConcrete({
  diameterIn,
  depthIn,
  count = 1,
  wastePct = 10,
}) {
  const radiusFt = diameterIn / 24;
  const depthFt = depthIn / 12;
  const perTubeFt3 = Math.PI * radiusFt * radiusFt * depthFt;
  const totalFt3 = perTubeFt3 * count * (1 + wastePct / 100);
  return {
    perTubeFt3,
    totalFt3,
    totalYd3: totalFt3 / 27,
    bags80: Math.ceil(totalFt3 / CONCRETE_BAG_YIELD_FT3[80] - 1e-10),
    bags60: Math.ceil(totalFt3 / CONCRETE_BAG_YIELD_FT3[60] - 1e-10),
    bags40: Math.ceil(totalFt3 / CONCRETE_BAG_YIELD_FT3[40] - 1e-10),
  };
}

export function postHoleConcrete({
  holeDiameterIn,
  holeDepthIn,
  gravelDepthIn = 6,
  postSize = "4x4",
  count = 1,
  wastePct = 10,
}) {
  if (gravelDepthIn >= holeDepthIn) {
    throw new Error("Gravel depth must be less than total hole depth.");
  }
  const holeAreaFt2 = Math.PI * (holeDiameterIn / 24) ** 2;
  const postAreaFt2 = POST_CROSS_SECTION_FT2[postSize];
  if (postAreaFt2 === undefined) throw new Error(`Unsupported post size: ${postSize}`);
  if (postAreaFt2 >= holeAreaFt2) throw new Error("Hole diameter must exceed post size.");
  const concreteDepthFt = (holeDepthIn - gravelDepthIn) / 12;
  const netPerHoleFt3 = (holeAreaFt2 - postAreaFt2) * concreteDepthFt;
  const totalConcreteFt3 = netPerHoleFt3 * count * (1 + wastePct / 100);
  const totalGravelFt3 = holeAreaFt2 * (gravelDepthIn / 12) * count;
  return {
    netPerHoleFt3,
    totalConcreteFt3,
    totalConcreteYd3: totalConcreteFt3 / 27,
    bags50FastSet: Math.ceil(totalConcreteFt3 / CONCRETE_BAG_YIELD_FT3[50] - 1e-10),
    bags60: Math.ceil(totalConcreteFt3 / CONCRETE_BAG_YIELD_FT3[60] - 1e-10),
    bags80: Math.ceil(totalConcreteFt3 / CONCRETE_BAG_YIELD_FT3[80] - 1e-10),
    gravelFt3: totalGravelFt3,
    gravelBagsHalfCuFt: totalGravelFt3 > 0 ? Math.ceil(totalGravelFt3 / 0.5 - 1e-10) : 0,
  };
}

export function logBoardFeet({ dibIn, lengthFt, count = 1 }) {
  if (dibIn < 4) throw new Error("Small-end DIB must be at least 4 inches.");
  const doyleSingle = ((dibIn - 4) / 4) ** 2 * lengthFt;
  const scribnerSingle = Math.max(0, (0.79 * dibIn * dibIn - 2 * dibIn - 4) * (lengthFt / 16));
  const fullSections = Math.floor(lengthFt / 4);
  const remFt = lengthFt - fullSections * 4;
  let intlSingle = 0;
  for (let i = 0; i < fullSections; i++) {
    const d = dibIn + 0.5 * i;
    intlSingle += Math.max(0, 0.199 * d * d - 0.642 * d);
  }
  if (remFt > 1e-9) {
    const d = dibIn + 0.5 * fullSections;
    intlSingle += Math.max(0, (0.199 * d * d - 0.642 * d) * (remFt / 4));
  }
  const solidFt3 = Math.PI * (dibIn / 24) ** 2 * lengthFt * count;
  return {
    doyleBf: doyleSingle * count,
    scribnerBf: scribnerSingle * count,
    internationalQuarterBf: intlSingle * count,
    solidFt3,
    approxFirewoodCords: solidFt3 / 85,
  };
}
