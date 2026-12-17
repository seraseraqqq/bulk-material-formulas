# bulk-material-formulas

Zero-dependency TypeScript/ESM engineering formulas and standardized bulk density reference tables for construction, landscaping, masonry, concrete footing, aquarium substrate, and forestry sawlog calculations.

Interactive web calculators & free ad-free embeddable widgets powered by these formulas live at **[bulkcalc.org](https://bulkcalc.org/)**.

## Standardized References Included

- **Unit Conversions (NIST SP 811):** Exact international foot (`0.3048 m`), cubic yards (`27 ft³`), US short tons (`2,000 lb`), and metric tonnes.
- **Concrete Masonry Units (ASTM C90):** Modular `1.125 blocks/ft²` (`3/8"` mortar joint) and hollow core concrete grout fill volumes for `4"`, `6"`, `8"`, and `12"` CMU blocks. → [Live Cinder Block & Core-Fill Calculator](https://bulkcalc.org/calculators/cinder-block/)
- **Concrete Bag Yields (ASTM C387):** Exact premixed yields for `40 lb` (`0.30 ft³`), `50 lb` fast-setting (`0.375 ft³`), `60 lb` (`0.45 ft³`), and `80 lb` (`0.60 ft³`) concrete bags for cylindrical Sonotubes and post holes (subtracting actual wood/steel post cross-sections and bottom `#57` drainage gravel). → [Live Sonotube Calculator](https://bulkcalc.org/calculators/sonotube/) · [Live Post Hole Concrete Calculator](https://bulkcalc.org/calculators/post-hole-concrete/)
- **Forestry Log Scale Rules (USDA Forest Service):** Side-by-side **Doyle**, **Scribner**, and **International 1/4-Inch** sawlog board-foot rules from small-end diameter inside bark (DIB) and log length. → [Live Log Board Foot Calculator](https://bulkcalc.org/calculators/log-board-foot/) · [Live Firewood Cord Calculator](https://bulkcalc.org/calculators/firewood-cord/)
- **Bulk Aggregate & Substrate Densities:** `#57` crushed stone (`2,700 lb/yd³`), `#411` crusher run (`3,000 lb/yd³`), dry/damp sand (`2,700–3,200 lb/yd³`), screened topsoil (`2,200 lb/yd³`), shredded mulch (`700 lb/yd³`), and aquarium gravel/sand/aquasoil (`55–105 lb/ft³`). → [Live Aquarium Gravel Calculator](https://bulkcalc.org/calculators/aquarium-gravel/) · [Live #57 Gravel Calculator](https://bulkcalc.org/calculators/57-gravel/)

## Quick Usage (Node.js 18+)

```js
import {
  cmuWallTakeoff,
  sonotubeConcrete,
  postHoleConcrete,
  logBoardFeet,
  BULK_DENSITIES_LB_PER_YD3,
} from "./index.mjs";

// 20 × 8 ft standard 8" CMU wall, 100% grouted cores, +5% waste
console.log(cmuWallTakeoff({ lengthFt: 20, heightFt: 8, blockSize: "8x8x16", fillRatio: 1, wastePct: 5 }));
// => { blocks: 189, mortarBags80: 16, coreFt3: 51.975, coreYd3: 1.925, coreBags80: 87 }

// Four 12" × 48" Sonotube deck footings (+10% buffer)
console.log(sonotubeConcrete({ diameterIn: 12, depthIn: 48, count: 4, wastePct: 10 }));
// => { totalFt3: 13.823..., totalYd3: 0.512..., bags80: 24, bags60: 31, bags40: 47 }

// Ten 10" × 30" fence post holes for 4×4 posts with 6" bottom #57 gravel
console.log(postHoleConcrete({ holeDiameterIn: 10, holeDepthIn: 30, gravelDepthIn: 6, postSize: "4x4", count: 10, wastePct: 10 }));

// Standard 16" DIB × 16 ft sawlog across all 3 North American log rules
console.log(logBoardFeet({ dibIn: 16, lengthFt: 16 }));
// => { doyleBf: 144, scribnerBf: 166.24, internationalQuarterBf: 180.56... }
```

## Free Embeddable Calculators for Websites

Need an interactive, ad-free calculator widget on a contractor, DIY, landscaping, or woodworking site? Grab a responsive HTML iframe snippet for any of the 42 calculators at **[bulkcalc.org/embed/](https://bulkcalc.org/embed/)**.

## Run Tests

```bash
node --test
```

## License

MIT
