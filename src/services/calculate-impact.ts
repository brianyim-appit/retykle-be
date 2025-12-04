const skuMap = new Map<string, { co2: number; water: number }>([
  ["PNT_DEN_285", { co2: 89.52, water: 6.88 }],
  ["PNT_DEN_305", { co2: 44.83, water: 45.89 }],
  ["PNT_DEN_405", { co2: 29.9, water: 42.8 }],
  ["SRT_COT_111", { co2: 33.74, water: 57.56 }],
  ["SRT_COT_122", { co2: 13.58, water: 40.23 }],
  ["SRT_COT_133", { co2: 25.87, water: 97.07 }],
  ["SRT_COT_211", { co2: 54.61, water: 91.79 }],
  ["SRT_COT_222", { co2: 5.87, water: 74.63 }],
  ["SRT_COT_233", { co2: 21.37, water: 9.03 }],
  ["SRT_COT_311", { co2: 71.95, water: 47.1 }],
  ["SRT_COT_322", { co2: 50.32, water: 88.62 }],
  ["SRT_COT_333", { co2: 69.52, water: 50.32 }],
  ["SRT_COT_411", { co2: 94.86, water: 14.89 }],
  ["SRT_COT_422", { co2: 22.77, water: 33.61 }],
  ["SRT_COT_433", { co2: 20.31, water: 70.89 }],
]);

export const calculateImpact = (sku: string) =>
  skuMap.get(sku) || { co2: 0, water: 0 };
